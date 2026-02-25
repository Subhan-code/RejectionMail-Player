$extpath = 'c:\Users\we\Desktop\seo\rejection-sound-extension\faaaah.wav'
Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$synth.SelectVoiceByHints([System.Speech.Synthesis.VoiceGender]::Male)
$synth.SetOutputToWaveFile($extpath)
$synth.Speak('FAAAAAAAAAAHHHHHHH')
$synth.Dispose()
Write-Host "Generated sound file!"
