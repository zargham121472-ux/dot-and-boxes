@echo off
REM Run hermesc without changing cwd (Gradle passes paths relative to project root).
setlocal
set "BIN=%~dp0..\node_modules\hermes-compiler\hermesc\win64-bin"
"%BIN%\hermesc.exe" %*
exit /b %ERRORLEVEL%
