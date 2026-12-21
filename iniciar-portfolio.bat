@echo off
setlocal EnableExtensions

set "SCRIPT_DIR=%~dp0"
set "PORT=3004"
set "URL=http://localhost:%PORT%"
set "DRY_RUN=0"

if /I "%~1"=="--dry-run" set "DRY_RUN=1"

cd /d "%SCRIPT_DIR%"
if errorlevel 1 (
  echo [ERRO] Nao foi possivel acessar a pasta do projeto: "%SCRIPT_DIR%"
  exit /b 1
)

where node >nul 2>&1
if errorlevel 1 (
  echo [ERRO] Node.js nao encontrado no PATH. Instale Node.js para executar o portfolio.
  exit /b 1
)

where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo [ERRO] npm nao encontrado no PATH.
  exit /b 1
)

if not exist "%SCRIPT_DIR%package.json" (
  echo [ERRO] package.json nao encontrado em "%SCRIPT_DIR%".
  exit /b 1
)

if "%DRY_RUN%"=="1" (
  echo [DRY-RUN] Portfolio Oficial de Samuel Vitor
  echo [DRY-RUN] Pasta: %SCRIPT_DIR%
  if exist "%SCRIPT_DIR%node_modules" (
    echo [DRY-RUN] Dependencias: node_modules encontrado.
  ) else (
    echo [DRY-RUN] Dependencias: node_modules ausente ^(seria instalado via npm.cmd install^).
  )
  echo [DRY-RUN] Comando previsto: npm.cmd run dev ^(porta %PORT%^)
  echo [DRY-RUN] URL prevista: %URL%
  echo [DRY-RUN] Verificacao concluida com sucesso.
  exit /b 0
)

if not exist "%SCRIPT_DIR%node_modules" (
  echo [INFO] Instalando dependencias do projeto...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERRO] Falha ao instalar dependencias.
    exit /b 1
  )
)

echo [INFO] Iniciando o Portfolio de Samuel Vitor em %URL% ...
echo [INFO] Pressione Ctrl+C nesta janela para encerrar o servidor com seguranca.

start "" /b cmd /c "timeout /t 3 /nobreak >nul & start "" "%URL%""

call npm.cmd run dev
set "EXIT_CODE=%ERRORLEVEL%"

echo [INFO] Servidor encerrado ^(codigo %EXIT_CODE%^).
exit /b %EXIT_CODE%
