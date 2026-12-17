<#
.SYNOPSIS
PowerShell runner for ai-document-generator.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-document-generator'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Soạn thảo hợp đồng thương mại: Hợp đồng dịch vụ, hợp đồng mua bán hàng hóa, hợp đồng nguyên tắc, phụ lục gia hạn hoặc điều chỉnh đơn giá',
    'Tạo chứng từ giao dịch & nội bộ: Báo giá (Quotation), Biên bản nghiệm thu & thanh lý hợp đồng, Giấy ủy quyền, Công văn, Quyết định hành chính',
    'Xây dựng bộ hồ sơ năng lực (Company Profile / Hồ sơ dự thầu): Tóm tắt pháp nhân, sơ đồ tổ chức, năng lực nhân sự chủ chốt, danh mục dự án tiêu biểu'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Document Generator - Generate contracts, quotes, and forms from templates | Soạn hợp đồng, báo giá và hồ sơ từ biểu mẫu'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
