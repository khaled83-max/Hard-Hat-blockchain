import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("Coffre", function () {
  it("permet de deposer 1 ETH", async function () {
    const [alice] = await ethers.getSigners();
    const coffre = await ethers.deployContract("Coffre");
    await coffre.deposer({ value: ethers.parseEther("1") });
    expect(await coffre.soldes(alice.address)).to.equal(ethers.parseEther("1"));
    expect(await coffre.total()).to.equal(ethers.parseEther("1"));
  });

  it("permet de retirer les ETH", async function () {
    const [alice] = await ethers.getSigners();
    const coffre = await ethers.deployContract("Coffre");
    await coffre.deposer({ value: ethers.parseEther("1") });
    await coffre.retirer();
    expect(await coffre.soldes(alice.address)).to.equal(0n);
    expect(await coffre.total()).to.equal(0n);
  });

  it("refuse le retrait sans depot", async function () {
    const coffre = await ethers.deployContract("Coffre");
    await expect(coffre.retirer()).to.be.revertedWith("rien a retirer");
  });
});