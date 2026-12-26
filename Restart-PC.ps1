Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$form = New-Object System.Windows.Forms.Form
$form.Text = "Nexus - Reiniciar Windows"
$form.Size = New-Object System.Drawing.Size(390, 260)
$form.StartPosition = "CenterScreen"
$form.FormBorderStyle = "FixedDialog"
$form.MaximizeBox = $false
$form.MinimizeBox = $false
$form.TopMost = $true

$title = New-Object System.Windows.Forms.Label
$title.Text = "Reiniciar este computador?"
$title.Font = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)
$title.AutoSize = $true
$title.Location = New-Object System.Drawing.Point(38, 32)

$description = New-Object System.Windows.Forms.Label
$description.Text = "Todos os aplicativos e arquivos abertos precisam ser fechados."
$description.Font = New-Object System.Drawing.Font("Segoe UI", 9)
$description.Size = New-Object System.Drawing.Size(310, 42)
$description.Location = New-Object System.Drawing.Point(40, 76)

$cancelButton = New-Object System.Windows.Forms.Button
$cancelButton.Text = "Cancelar"
$cancelButton.Size = New-Object System.Drawing.Size(120, 42)
$cancelButton.Location = New-Object System.Drawing.Point(62, 145)
$cancelButton.DialogResult = [System.Windows.Forms.DialogResult]::Cancel

$restartButton = New-Object System.Windows.Forms.Button
$restartButton.Text = "Reiniciar"
$restartButton.Size = New-Object System.Drawing.Size(120, 42)
$restartButton.Location = New-Object System.Drawing.Point(194, 145)
$restartButton.BackColor = [System.Drawing.Color]::FromArgb(121, 87, 245)
$restartButton.ForeColor = [System.Drawing.Color]::White
$restartButton.FlatStyle = "Flat"
$restartButton.DialogResult = [System.Windows.Forms.DialogResult]::OK

$form.Controls.AddRange(@($title, $description, $cancelButton, $restartButton))
$form.AcceptButton = $restartButton
$form.CancelButton = $cancelButton

$result = $form.ShowDialog()

if ($result -eq [System.Windows.Forms.DialogResult]::OK) {
    Start-Process "shutdown.exe" -ArgumentList "/r /t 0" -WindowStyle Hidden
}
