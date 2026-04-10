@echo off
echo ====================================================
echo  DEPLOYING MONAD HACKATHON UPGRADES TO LIVE SITE
echo ====================================================
echo.
echo Staging changes...
git add .
echo.
echo Committing changes...
git commit -m "Fix: Update contract address and add automated deployer"
echo.
echo Pushing to GitHub...
git push origin main
echo.
echo ====================================================
echo  IF THE PUSH WAS SUCCESSFUL, YOUR SITE IS UPDATING!
echo ====================================================
pause
