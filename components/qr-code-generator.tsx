'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Copy, RotateCcw, Download, QrCode, Settings } from 'lucide-react'
import QRCode from 'qrcode'

// TypeScript interfaces
interface QRGenerationRecord {
  input: string
  dataUrl: string
  errorCorrectionLevel: string
  timestamp: string
  size?: number
}

type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H'

interface QuickTestPreset {
  label: string
  value: string
  type: 'url' | 'email' | 'phone' | 'wifi' | 'text'
}

// Constants
const ERROR_CORRECTION_INFO = {
  L: { name: '低 (7%)', description: '适用于清洁环境' },
  M: { name: '中 (15%)', description: '标准使用' },
  Q: { name: '四分位 (25%)', description: '工业环境' },
  H: { name: '高 (30%)', description: '恶劣环境' }
}

const QUICK_TEST_PRESETS: QuickTestPreset[] = [
  { label: '网站链接', value: 'https://www.example.com', type: 'url' },
  { label: '邮箱地址', value: 'mailto:contact@example.com', type: 'email' },
  { label: '电话号码', value: 'tel:+86-138-0013-8000', type: 'phone' },
  { label: 'WiFi连接', value: 'WIFI:T:WPA;S:MyNetwork;P:password123;;', type: 'wifi' },
  { label: '普通文本', value: '你好，世界！', type: 'text' }
]

const QR_CODE_SIZE_LIMIT = 2953

export default function QRCodeGenerator() {
  // State management
  const [inputText, setInputText] = useState('')
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('')
  const [errorCorrectionLevel, setErrorCorrectionLevel] = useState<ErrorCorrectionLevel>('M')
  const [error, setError] = useState('')
  const [generationHistory, setGenerationHistory] = useState<QRGenerationRecord[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  
  // Use ref to track last generated key to avoid useEffect dependency issues
  const lastGeneratedKeyRef = useRef('')

  // Input validation
  const validateInput = useCallback((text: string) => {
    setError('')
    
    if (text.length > QR_CODE_SIZE_LIMIT) {
      setError(`文本长度超出限制，最多支持 ${QR_CODE_SIZE_LIMIT} 个字符`)
      return false
    }
    
    return true
  }, [])

  // Handle input change with validation
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value
    setInputText(newText)
    
    if (newText.trim()) {
      validateInput(newText)
    } else {
      setError('')
    }
  }, [validateInput])

  // QR code generation function
  const generateQRCode = useCallback(async (text: string, errorCorrection: ErrorCorrectionLevel) => {
    if (!text.trim() || !validateInput(text)) {
      return
    }

    // Create a unique key for this generation to prevent duplicates
    const generationKey = `${text}-${errorCorrection}`
    if (generationKey === lastGeneratedKeyRef.current) {
      return // Skip if we just generated the same QR code
    }

    setIsGenerating(true)
    setError('')

    try {
      const dataUrl = await QRCode.toDataURL(text, {
        errorCorrectionLevel: errorCorrection,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        width: 256
      })

      setQrCodeDataUrl(dataUrl)
      lastGeneratedKeyRef.current = generationKey
      
      // Add to history
      const newRecord: QRGenerationRecord = {
        input: text,
        dataUrl: dataUrl,
        errorCorrectionLevel: errorCorrection,
        timestamp: new Date().toLocaleString('zh-CN'),
        size: 256
      }
      
      setGenerationHistory(prev => [newRecord, ...prev.slice(0, 4)])
      
    } catch (err) {
      console.error('QR code generation failed:', err)
      setError('二维码生成失败，请检查输入内容')
      setQrCodeDataUrl('')
    } finally {
      setIsGenerating(false)
    }
  }, [validateInput])



  // Clear QR code when input is empty
  useEffect(() => {
    if (!inputText.trim()) {
      setQrCodeDataUrl('')
    }
  }, [inputText])

  // Regenerate QR code when error correction level changes (only if QR code already exists)
  useEffect(() => {
    if (qrCodeDataUrl && inputText.trim()) {
      generateQRCode(inputText, errorCorrectionLevel)
    }
  }, [errorCorrectionLevel, generateQRCode, qrCodeDataUrl])

  // Handle manual generation
  const handleGenerate = useCallback(() => {
    if (inputText.trim()) {
      generateQRCode(inputText, errorCorrectionLevel)
    }
  }, [inputText, errorCorrectionLevel, generateQRCode])

  // Handle download
  const handleDownload = useCallback(async () => {
    if (!qrCodeDataUrl) return

    try {
      // Generate high-resolution QR code for download
      const highResDataUrl = await QRCode.toDataURL(inputText, {
        errorCorrectionLevel: errorCorrectionLevel,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        width: 512 // Higher resolution for printing
      })

      // Create download link
      const link = document.createElement('a')
      link.href = highResDataUrl
      
      // Generate filename with timestamp
      const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')
      const filename = `qrcode-${timestamp}.png`
      link.download = filename
      
      // Trigger download
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
    } catch (err) {
      console.error('Download failed:', err)
      setError('下载失败，请重试')
    }
  }, [qrCodeDataUrl, inputText, errorCorrectionLevel])

  // Handle clear
  const handleClear = useCallback(() => {
    setInputText('')
    setQrCodeDataUrl('')
    setError('')
    lastGeneratedKeyRef.current = ''
  }, [])

  // Handle copy to clipboard
  const handleCopy = useCallback(async () => {
    if (!qrCodeDataUrl) return

    try {
      // Convert data URL to blob
      const response = await fetch(qrCodeDataUrl)
      const blob = await response.blob()
      
      // Copy to clipboard using the Clipboard API
      if (navigator.clipboard && window.ClipboardItem) {
        await navigator.clipboard.write([
          new ClipboardItem({
            [blob.type]: blob
          })
        ])
        
        // Show success feedback (we'll implement toast later)
        console.log('二维码已复制到剪贴板')
      } else {
        // Fallback: copy the data URL as text
        await navigator.clipboard.writeText(qrCodeDataUrl)
        console.log('二维码数据已复制到剪贴板')
      }
      
    } catch (err) {
      console.error('Copy failed:', err)
      setError('复制失败，请重试或使用下载功能')
    }
  }, [qrCodeDataUrl])

  // Handle history selection
  const handleHistorySelect = useCallback((record: QRGenerationRecord) => {
    setInputText(record.input)
    setQrCodeDataUrl(record.dataUrl)
    setErrorCorrectionLevel(record.errorCorrectionLevel as ErrorCorrectionLevel)
    setError('')
    lastGeneratedKeyRef.current = `${record.input}-${record.errorCorrectionLevel}`
  }, [])

  // Handle clear history
  const handleClearHistory = useCallback(() => {
    setGenerationHistory([])
  }, [])

  // Handle quick test
  const handleQuickTest = useCallback((preset: QuickTestPreset) => {
    setInputText(preset.value)
    setError('')
    // Generate QR code immediately for quick test
    generateQRCode(preset.value, errorCorrectionLevel)
  }, [generateQRCode, errorCorrectionLevel])

  return (
    <TooltipProvider>
      <div className="container mx-auto p-4 max-w-6xl">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white mr-4">
            <QrCode className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">二维码生成器</h1>
            <p className="text-muted-foreground">
              将文本内容转换为二维码，支持多种纠错级别和格式
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* 主要功能区域 */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <QrCode className="h-5 w-5 text-green-500" />
                  <div>
                    <CardTitle>二维码生成工具</CardTitle>
                    <CardDescription>
                      输入文本内容，点击按钮生成二维码
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Settings className="h-4 w-4 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>纠错级别设置</p>
                    </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Select value={errorCorrectionLevel} onValueChange={(value: ErrorCorrectionLevel) => setErrorCorrectionLevel(value)}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(ERROR_CORRECTION_INFO).map(([level, info]) => (
                            <SelectItem key={level} value={level}>
                              {info.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{ERROR_CORRECTION_INFO[errorCorrectionLevel].description}</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* 输入和输出区域 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 输入区域 */}
                <div className="space-y-2">
                  <Label htmlFor="input">输入文本</Label>
                  <Textarea
                    id="input"
                    placeholder="请输入要生成二维码的文本内容，点击生成按钮..."
                    value={inputText}
                    onChange={handleInputChange}
                    className={`min-h-[200px] resize-none ${
                      error ? 'border-destructive focus-visible:ring-destructive' : ''
                    }`}
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>字符数: {inputText.length}</span>
                    <span className={inputText.length > QR_CODE_SIZE_LIMIT ? 'text-destructive' : ''}>
                      限制: {QR_CODE_SIZE_LIMIT}
                    </span>
                  </div>
                </div>

                {/* 二维码预览区域 */}
                <div className="space-y-2">
                  <Label>二维码预览</Label>
                  <div className="min-h-[200px] border rounded-md bg-muted/20 flex items-center justify-center relative">
                    {isGenerating ? (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                        <span>生成中...</span>
                      </div>
                    ) : qrCodeDataUrl ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <img 
                            src={qrCodeDataUrl} 
                            alt="Generated QR Code" 
                            className="max-w-full max-h-full cursor-pointer"
                          />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>纠错级别: {ERROR_CORRECTION_INFO[errorCorrectionLevel].name}</p>
                          <p>尺寸: 256x256px</p>
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      <div className="text-center text-muted-foreground">
                        <QrCode className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p>二维码将显示在这里</p>
                      </div>
                    )}
                  </div>
                  {qrCodeDataUrl && (
                    <div className="flex gap-2 justify-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopy}
                        disabled={!qrCodeDataUrl}
                        className="flex items-center gap-2"
                      >
                        <Copy className="h-4 w-4" />
                        复制
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleDownload}
                        disabled={!qrCodeDataUrl}
                        className="flex items-center gap-2"
                      >
                        <Download className="h-4 w-4" />
                        下载
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* 错误提示 */}
              {error && (
                <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md">
                  {error}
                </div>
              )}

              {/* 操作按钮 */}
              <div className="flex gap-3 justify-center">
                <Button onClick={handleGenerate} className="px-8" disabled={!inputText.trim() || isGenerating}>
                  <QrCode className="h-4 w-4 mr-2" />
                  {isGenerating ? '生成中...' : '生成二维码'}
                </Button>
                <Button variant="outline" onClick={handleClear}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  清空
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-6">
          {/* 生成历史 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">生成历史</CardTitle>
                {generationHistory.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearHistory}
                    className="h-auto p-1 text-muted-foreground"
                  >
                    清空
                  </Button>
                )}
              </div>
              <CardDescription>
                最近的生成记录
              </CardDescription>
            </CardHeader>
            <CardContent>
              {generationHistory.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  暂无生成记录
                </p>
              ) : (
                <div className="space-y-3">
                  {generationHistory.map((record, index) => (
                    <div 
                      key={index} 
                      className="p-3 rounded-lg border bg-muted/20 cursor-pointer hover:bg-muted/30 transition-colors"
                      onClick={() => handleHistorySelect(record)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-green-600 dark:text-green-400">
                          {ERROR_CORRECTION_INFO[record.errorCorrectionLevel as ErrorCorrectionLevel]?.name || record.errorCorrectionLevel}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {record.timestamp}
                        </span>
                      </div>
                      <div className="text-sm mb-2 break-all">
                        <span className="font-medium">内容:</span> {record.input.slice(0, 20)}{record.input.length > 20 ? '...' : ''}
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 flex items-center justify-center bg-background rounded p-1">
                          <img 
                            src={record.dataUrl} 
                            alt="QR Code" 
                            className="w-12 h-12 object-contain"
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            navigator.clipboard.writeText(record.input).catch(console.error)
                          }}
                          className="h-auto p-1"
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* 快速测试 */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">快速测试</CardTitle>
              <CardDescription>
                点击测试常用二维码类型
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {QUICK_TEST_PRESETS.map((preset) => (
                  <Button
                    key={preset.label}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickTest(preset)}
                    className="w-full justify-start text-left"
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 使用说明 */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg">关于二维码</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">什么是二维码？</h4>
            <p className="text-sm text-muted-foreground">
              二维码（QR Code）是一种矩阵式二维条码，能够存储大量信息，
              包括文本、网址、联系信息等，通过手机等设备扫描即可快速获取信息。
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-2">纠错级别说明</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <strong>低 (L)</strong>：约7%纠错能力，适用于清洁环境</li>
              <li>• <strong>中 (M)</strong>：约15%纠错能力，标准使用场景</li>
              <li>• <strong>四分位 (Q)</strong>：约25%纠错能力，工业环境</li>
              <li>• <strong>高 (H)</strong>：约30%纠错能力，恶劣环境</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">常见应用</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 网站链接分享</li>
              <li>• 联系信息交换</li>
              <li>• WiFi密码分享</li>
              <li>• 产品信息展示</li>
              <li>• 移动支付</li>
            </ul>
          </div>
        </CardContent>
      </Card>
      </div>
    </TooltipProvider>
  )
}