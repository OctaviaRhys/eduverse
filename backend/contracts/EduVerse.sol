// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {FHE, euint8, euint16, euint32, euint64, euint256, ebool, externalEuint32, externalEuint16, externalEuint8} from "@fhevm/solidity/lib/FHE.sol";
import {SepoliaConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

/// @title EduVerse - Privacy-preserving micro courses with Zama FHEVM
/// @notice Single-contract implementation. Follows the same FHE patterns as template (fromExternal, allow/allowThis, encrypted ops).
contract EduVerse is SepoliaConfig {
    struct Course {
        address creator;
        string uri; // link to video or metadata
        uint256 createdAt;
        // Encrypted aggregates
        euint32 ratingSum;     // sum of ratings (1..5)
        euint32 ratingCount;   // count of ratings
        euint32 tipsSum;       // optional encrypted sum of tip units
    }

    uint256 public nextCourseId;
    mapping(uint256 => Course) private courses;
    mapping(uint256 => mapping(address => bool)) private hasRated; // plaintext anti-double-rate

    event CourseCreated(uint256 indexed courseId, address indexed creator, string uri);
    event CourseRated(uint256 indexed courseId, address indexed rater);
    event CourseTipped(uint256 indexed courseId, address indexed from);

    /// @notice Create a course with metadata URI. Initializes encrypted aggregates to 0.
    function createCourse(string calldata uri) external returns (uint256 courseId) {
        courseId = ++nextCourseId;

        courses[courseId] = Course({
            creator: msg.sender,
            uri: uri,
            createdAt: block.timestamp,
            ratingSum: FHE.asEuint32(0),
            ratingCount: FHE.asEuint32(0),
            tipsSum: FHE.asEuint32(0)
        });

        // Allow course creator to decrypt aggregates; also allow contract for internal ops
        _allowAllFor(courseId, msg.sender);

        emit CourseCreated(courseId, msg.sender, uri);
    }

    /// @notice Submit an encrypted rating in [1..5]. One rating per address per course.
    function rateCourse(
        uint256 courseId,
        externalEuint32 encRating,
        bytes calldata inputProof
    ) external {
        require(courseId > 0 && courseId <= nextCourseId, "invalid course");
        require(!hasRated[courseId][msg.sender], "already rated");

        // Convert external handle -> internal encrypted value
        euint32 rating = FHE.fromExternal(encRating, inputProof);

        // Clamp to [1..5] using encrypted min/max logic
        euint32 one = FHE.asEuint32(1);
        euint32 five = FHE.asEuint32(5);
        // rating' = min(max(rating, 1), 5)
        euint32 r1 = FHE.max(rating, one);
        euint32 r2 = FHE.min(r1, five);

        // ratingSum += r2; ratingCount += 1
        courses[courseId].ratingSum = FHE.add(courses[courseId].ratingSum, r2);
        courses[courseId].ratingCount = FHE.add(courses[courseId].ratingCount, FHE.asEuint32(1));

        _allowAllFor(courseId, msg.sender);

        hasRated[courseId][msg.sender] = true; // plaintext anti-abuse guard
        emit CourseRated(courseId, msg.sender);
    }

    /// @notice Optionally tip the creator with an encrypted tip unit amount (arbitrary unit)
    function tipCreator(
        uint256 courseId,
        externalEuint32 encTip,
        bytes calldata inputProof
    ) external {
        require(courseId > 0 && courseId <= nextCourseId, "invalid course");

        euint32 tip = FHE.fromExternal(encTip, inputProof);
        // Ensure non-negative via max(tip, 0)
        euint32 zero = FHE.asEuint32(0);
        euint32 t = FHE.max(tip, zero);
        courses[courseId].tipsSum = FHE.add(courses[courseId].tipsSum, t);

        _allowAllFor(courseId, msg.sender);
        emit CourseTipped(courseId, msg.sender);
    }

    // ============================= Views (encrypted handles) =============================
    function getCourse(uint256 courseId) external view returns (
        address creator,
        string memory uri,
        uint256 createdAt
    ) {
        Course storage c = courses[courseId];
        return (c.creator, c.uri, c.createdAt);
    }

    function getRatingSum(uint256 courseId) external view returns (euint32) {
        return courses[courseId].ratingSum;
    }
    function getRatingCount(uint256 courseId) external view returns (euint32) {
        return courses[courseId].ratingCount;
    }
    function getTipsSum(uint256 courseId) external view returns (euint32) {
        return courses[courseId].tipsSum;
    }

    /// @notice Encrypted predicate whether course average rating >= threshold (1..5)
    function isHighRated(uint256 courseId, externalEuint32 encThreshold, bytes calldata inputProof) external returns (ebool) {
        Course storage c = courses[courseId];
        euint32 threshold = FHE.fromExternal(encThreshold, inputProof);
        euint32 one = FHE.asEuint32(1);
        euint32 five = FHE.asEuint32(5);
        euint32 thr = FHE.min(FHE.max(threshold, one), five);

        // Compare: ratingSum >= threshold * ratingCount 
        // Avoid revealing division; do multiplication in ciphertext domain
        euint32 rhs = FHE.mul(thr, c.ratingCount);
        ebool ge = FHE.ge(c.ratingSum, rhs);

        // Grant decryption rights for result to caller and contract
        FHE.allow(ge, msg.sender);
        FHE.allowThis(ge);
        return ge;
    }

    // ============================= Internal =============================
    function _allowAllFor(uint256 courseId, address user) internal {
        FHE.allowThis(courses[courseId].ratingSum);
        FHE.allowThis(courses[courseId].ratingCount);
        FHE.allowThis(courses[courseId].tipsSum);
        FHE.allow(courses[courseId].ratingSum, user);
        FHE.allow(courses[courseId].ratingCount, user);
        FHE.allow(courses[courseId].tipsSum, user);
    }
}


