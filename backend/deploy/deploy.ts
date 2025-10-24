import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy, log } = hre.deployments;

  const d = await deploy("EduVerse", {
    from: deployer,
    log: true,
  });

  log(`EduVerse deployed at: ${d.address}`);
};

export default func;
func.id = "deploy_eduverse";
func.tags = ["EduVerse"];


