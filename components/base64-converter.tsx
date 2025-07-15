'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Copy, RotateCcw, ArrowUpDown, FileText, Download, Upload } from 'lucide-react'

export default function Base64Converter() {
  const [inputText, setInputText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [error, setError] = useState('')
  const [conversionHistory, setConversionHistory] = useState<Array<{input: string, output: string, mode: string, timestamp: string}>>([])

  const handleConvert = () => {
    setError('')
    
    if (!inputText.trim()) {
      setError('请输入要转换的内容')
      return
    }

    try {
      let result = ''
      if (mode === 'encode') {
        // 编码：文本 -> Base64
        result = btoa(unescape(encodeURIComponent(inputText)))
      } else {
        // 解码：Base64 -> 文本
        result = decodeURIComponent(escape(atob(inputText)))
      }
      
      setOutputText(result)
      
      // 添加到历史记录
      const newRecord = {
        input: inputText,
        output: result,
        mode: mode === 'encode' ? '编码' : '解码',
        timestamp: new Date().toLocaleString('zh-CN')
      }
      setConversionHistory(prev => [newRecord, ...prev.slice(0, 4)]) // 保留最近5条记录
      
    } catch (err) {
      setError(mode === 'encode' ? '编码失败，请检查输入内容' : '解码失败，请检查 Base64 格式是否正确')
      setOutputText('')
    }
  }

  const handleClear = () => {
    setInputText('')
    setOutputText('')
    setError('')
  }

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  const handleSwapMode = () => {
    setMode(mode === 'encode' ? 'decode' : 'encode')
    // 交换输入输出内容
    if (outputText) {
      setInputText(outputText)
      setOutputText('')
    }
    setError('')
  }

  const handleClearHistory = () => {
    setConversionHistory([])
  }

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white mr-4">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">Base64 编解码工具</h1>
            <p className="text-muted-foreground">
              简单易用的在线 Base64 编码和解码工具，支持中文和特殊字符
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
                  {mode === 'encode' ? (
                    <Upload className="h-5 w-5 text-blue-500" />
                  ) : (
                    <Download className="h-5 w-5 text-green-500" />
                  )}
                  <div>
                    <CardTitle>
                      {mode === 'encode' ? 'Base64 编码' : 'Base64 解码'}
                    </CardTitle>
                    <CardDescription>
                      {mode === 'encode' 
                        ? '将普通文本转换为 Base64 编码格式' 
                        : '将 Base64 编码转换为普通文本'
                      }
                    </CardDescription>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSwapMode}
                  className="flex items-center gap-2"
                >
                  <ArrowUpDown className="h-4 w-4" />
                  切换模式
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 输入区域 */}
                <div className="space-y-2">
                  <Label htmlFor="input">
                    {mode === 'encode' ? '输入文本' : '输入 Base64'}
                  </Label>
                  <Textarea
                    id="input"
                    placeholder={
                      mode === 'encode' 
                        ? '请输入要编码的文本内容...' 
                        : '请输入要解码的 Base64 内容...'
                    }
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="min-h-[200px] resize-none"
                  />
                  <div className="text-sm text-muted-foreground">
                    字符数: {inputText.length}
                  </div>
                </div>

                {/* 输出区域 */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="output">
                      {mode === 'encode' ? '输出 Base64' : '输出文本'}
                    </Label>
                    {outputText && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopy(outputText)}
                        className="h-auto p-1"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <Textarea
                    id="output"
                    placeholder="转换结果将显示在这里..."
                    value={outputText}
                    readOnly
                    className="min-h-[200px] resize-none bg-muted/50 font-mono"
                  />
                  <div className="text-sm text-muted-foreground">
                    字符数: {outputText.length}
                  </div>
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
                <Button onClick={handleConvert} className="px-8" disabled={!inputText.trim()}>
                  {mode === 'encode' ? (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      编码
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 mr-2" />
                      解码
                    </>
                  )}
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
          {/* 转换历史 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">转换历史</CardTitle>
                {conversionHistory.length > 0 && (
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
                最近的转换记录
              </CardDescription>
            </CardHeader>
            <CardContent>
              {conversionHistory.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  暂无转换记录
                </p>
              ) : (
                <div className="space-y-3">
                  {conversionHistory.map((record, index) => (
                    <div key={index} className="p-3 rounded-lg border bg-muted/20">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                          {record.mode}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {record.timestamp}
                        </span>
                      </div>
                      <div className="text-sm mb-2 break-all">
                        <span className="font-medium">输入:</span> {record.input.slice(0, 15)}{record.input.length > 15 ? '...' : ''}
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="text-xs font-mono bg-background px-2 py-1 rounded flex-1 break-all">
                          {record.output.slice(0, 20)}{record.output.length > 20 ? '...' : ''}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(record.output)}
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
                点击测试常用文本
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  'Hello World',
                  '你好世界',
                  'Base64编码测试',
                  '123456',
                  'admin@example.com'
                ].map((text) => (
                  <Button
                    key={text}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInputText(text)
                      setMode('encode')
                    }}
                    className="w-full justify-start text-left"
                  >
                    {text}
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
          <CardTitle className="text-lg">关于 Base64</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">什么是 Base64？</h4>
            <p className="text-sm text-muted-foreground">
              Base64 是一种基于64个可打印字符来表示二进制数据的表示方法。
              它常用于在处理文本数据的场合，表示、传输、存储一些二进制数据。
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-2">编码规则</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 使用 A-Z、a-z、0-9、+、/ 共64个字符</li>
              <li>• 每3个字节转换为4个Base64字符</li>
              <li>• 不足3字节时用 = 号填充</li>
              <li>• 编码后数据大小约为原数据的4/3倍</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">常见应用</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 电子邮件附件传输</li>
              <li>• 网页中嵌入图片数据</li>
              <li>• API 数据传输</li>
              <li>• 配置文件中存储二进制数据</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}