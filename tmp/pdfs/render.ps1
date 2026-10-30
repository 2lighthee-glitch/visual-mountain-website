Add-Type -AssemblyName System.Runtime.WindowsRuntime
[Windows.Storage.StorageFile,Windows.Storage,ContentType=WindowsRuntime] | Out-Null
[Windows.Data.Pdf.PdfDocument,Windows.Data.Pdf,ContentType=WindowsRuntime] | Out-Null
[Windows.Storage.Streams.InMemoryRandomAccessStream,Windows.Storage.Streams,ContentType=WindowsRuntime] | Out-Null
function AwaitResult($operation, $resultType) {
 $method = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
 $task = $method.MakeGenericMethod($resultType).Invoke($null, @($operation)); $task.Wait(); return $task.Result
}
function AwaitAction($operation) { $method = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and !$_.IsGenericMethod -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncAction' } | Select-Object -First 1; $task=$method.Invoke($null,@($operation)); $task.Wait() }
$source = (Resolve-Path 'assets/AI광고제작하기_이현희_최종.pdf').Path
$file = AwaitResult ([Windows.Storage.StorageFile]::GetFileFromPathAsync($source)) ([Windows.Storage.StorageFile])
$pdf = AwaitResult ([Windows.Data.Pdf.PdfDocument]::LoadFromFileAsync($file)) ([Windows.Data.Pdf.PdfDocument])
Write-Output "Pages: $($pdf.PageCount)"
$outDir = New-Item -ItemType Directory -Force 'assets/coca-cola-presentation'
for ($i=0; $i -lt $pdf.PageCount; $i++) {
 $page=$pdf.GetPage($i)
 $stream=New-Object Windows.Storage.Streams.InMemoryRandomAccessStream
 $options=New-Object Windows.Data.Pdf.PdfPageRenderOptions
 $options.DestinationWidth=1600
 AwaitAction ($page.RenderToStreamAsync($stream,$options))
 $reader=[System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($stream)
 $output=[IO.File]::Create((Join-Path $outDir.FullName ('page-{0:D2}.png' -f ($i+1))))
 $reader.CopyTo($output); $output.Dispose(); $reader.Dispose(); $page.Dispose()
}
