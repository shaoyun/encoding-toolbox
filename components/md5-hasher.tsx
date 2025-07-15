'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Copy, RotateCcw, Hash, Eye, EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'

// 简单的 MD5 实现
function md5(str: string): string {
  function rotateLeft(value: number, amount: number): number {
    return (value << amount) | (value >>> (32 - amount))
  }

  function addUnsigned(x: number, y: number): number {
    const x4 = x & 0x40000000
    const y4 = y & 0x40000000
    const x8 = x & 0x80000000
    const y8 = y & 0x80000000
    const result = (x & 0x3fffffff) + (y & 0x3fffffff)
    
    if (x4 & y4) {
      return result ^ 0x80000000 ^ x8 ^ y8
    }
    if (x4 | y4) {
      if (result & 0x40000000) {
        return result ^ 0xc0000000 ^ x8 ^ y8
      } else {
        return result ^ 0x40000000 ^ x8 ^ y8
      }
    } else {
      return result ^ x8 ^ y8
    }
  }

  function f(x: number, y: number, z: number): number {
    return (x & y) | (~x & z)
  }

  function g(x: number, y: number, z: number): number {
    return (x & z) | (y & ~z)
  }

  function h(x: number, y: number, z: number): number {
    return x ^ y ^ z
  }

  function i(x: number, y: number, z: number): number {
    return y ^ (x | ~z)
  }

  function ff(a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number {
    a = addUnsigned(a, addUnsigned(addUnsigned(f(b, c, d), x), ac))
    return addUnsigned(rotateLeft(a, s), b)
  }

  function gg(a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number {
    a = addUnsigned(a, addUnsigned(addUnsigned(g(b, c, d), x), ac))
    return addUnsigned(rotateLeft(a, s), b)
  }

  function hh(a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number {
    a = addUnsigned(a, addUnsigned(addUnsigned(h(b, c, d), x), ac))
    return addUnsigned(rotateLeft(a, s), b)
  }

  function ii(a: number, b: number, c: number, d: number, x: number, s: number, ac: number): number {
    a = addUnsigned(a, addUnsigned(addUnsigned(i(b, c, d), x), ac))
    return addUnsigned(rotateLeft(a, s), b)
  }

  function convertToWordArray(str: string): number[] {
    const wordArray: number[] = []
    let i = 0
    
    for (i = 0; i < str.length * 8; i += 8) {
      wordArray[i >> 5] |= (str.charCodeAt(i / 8) & 0xff) << (i % 32)
    }
    return wordArray
  }

  function wordToHex(value: number): string {
    let result = ''
    for (let i = 0; i <= 3; i++) {
      const byte = (value >>> (i * 8)) & 0xff
      result += ('0' + byte.toString(16)).slice(-2)
    }
    return result
  }

  const utf8Str = unescape(encodeURIComponent(str))
  const x = convertToWordArray(utf8Str)
  const len = utf8Str.length * 8

  x[len >> 5] |= 0x80 << (len % 32)
  x[(((len + 64) >>> 9) << 4) + 14] = len

  let a = 1732584193
  let b = -271733879
  let c = -1732584194
  let d = 271733878

  for (let i = 0; i < x.length; i += 16) {
    const olda = a, oldb = b, oldc = c, oldd = d

    a = ff(a, b, c, d, x[i], 7, -680876936)
    d = ff(d, a, b, c, x[i + 1], 12, -389564586)
    c = ff(c, d, a, b, x[i + 2], 17, 606105819)
    b = ff(b, c, d, a, x[i + 3], 22, -1044525330)
    a = ff(a, b, c, d, x[i + 4], 7, -176418897)
    d = ff(d, a, b, c, x[i + 5], 12, 1200080426)
    c = ff(c, d, a, b, x[i + 6], 17, -1473231341)
    b = ff(b, c, d, a, x[i + 7], 22, -45705983)
    a = ff(a, b, c, d, x[i + 8], 7, 1770035416)
    d = ff(d, a, b, c, x[i + 9], 12, -1958414417)
    c = ff(c, d, a, b, x[i + 10], 17, -42063)
    b = ff(b, c, d, a, x[i + 11], 22, -1990404162)
    a = ff(a, b, c, d, x[i + 12], 7, 1804603682)
    d = ff(d, a, b, c, x[i + 13], 12, -40341101)
    c = ff(c, d, a, b, x[i + 14], 17, -1502002290)
    b = ff(b, c, d, a, x[i + 15], 22, 1236535329)

    a = gg(a, b, c, d, x[i + 1], 5, -165796510)
    d = gg(d, a, b, c, x[i + 6], 9, -1069501632)
    c = gg(c, d, a, b, x[i + 11], 14, 643717713)
    b = gg(b, c, d, a, x[i], 20, -373897302)
    a = gg(a, b, c, d, x[i + 5], 5, -701558691)
    d = gg(d, a, b, c, x[i + 10], 9, 38016083)
    c = gg(c, d, a, b, x[i + 15], 14, -660478335)
    b = gg(b, c, d, a, x[i + 4], 20, -405537848)
    a = gg(a, b, c, d, x[i + 9], 5, 568446438)
    d = gg(d, a, b, c, x[i + 14], 9, -1019803690)
    c = gg(c, d, a, b, x[i + 3], 14, -187363961)
    b = gg(b, c, d, a, x[i + 8], 20, 1163531501)
    a = gg(a, b, c, d, x[i + 13], 5, -1444681467)
    d = gg(d, a, b, c, x[i + 2], 9, -51403784)
    c = gg(c, d, a, b, x[i + 7], 14, 1735328473)
    b = gg(b, c, d, a, x[i + 12], 20, -1926607734)

    a = hh(a, b, c, d, x[i + 5], 4, -378558)
    d = hh(d, a, b, c, x[i + 8], 11, -2022574463)
    c = hh(c, d, a, b, x[i + 11], 16, 1839030562)
    b = hh(b, c, d, a, x[i + 14], 23, -35309556)
    a = hh(a, b, c, d, x[i + 1], 4, -1530992060)
    d = hh(d, a, b, c, x[i + 4], 11, 1272893353)
    c = hh(c, d, a, b, x[i + 7], 16, -155497632)
    b = hh(b, c, d, a, x[i + 10], 23, -1094730640)
    a = hh(a, b, c, d, x[i + 13], 4, 681279174)
    d = hh(d, a, b, c, x[i], 11, -358537222)
    c = hh(c, d, a, b, x[i + 3], 16, -722521979)
    b = hh(b, c, d, a, x[i + 6], 23, 76029189)
    a = hh(a, b, c, d, x[i + 9], 4, -640364487)
    d = hh(d, a, b, c, x[i + 12], 11, -421815835)
    c = hh(c, d, a, b, x[i + 15], 16, 530742520)
    b = hh(b, c, d, a, x[i + 2], 23, -995338651)

    a = ii(a, b, c, d, x[i], 6, -198630844)
    d = ii(d, a, b, c, x[i + 7], 10, 1126891415)
    c = ii(c, d, a, b, x[i + 14], 15, -1416354905)
    b = ii(b, c, d, a, x[i + 5], 21, -57434055)
    a = ii(a, b, c, d, x[i + 12], 6, 1700485571)
    d = ii(d, a, b, c, x[i + 3], 10, -1894986606)
    c = ii(c, d, a, b, x[i + 10], 15, -1051523)
    b = ii(b, c, d, a, x[i + 1], 21, -2054922799)
    a = ii(a, b, c, d, x[i + 8], 6, 1873313359)
    d = ii(d, a, b, c, x[i + 15], 10, -30611744)
    c = ii(c, d, a, b, x[i + 6], 15, -1560198380)
    b = ii(b, c, d, a, x[i + 13], 21, 1309151649)
    a = ii(a, b, c, d, x[i + 4], 6, -145523070)
    d = ii(d, a, b, c, x[i + 11], 10, -1120210379)
    c = ii(c, d, a, b, x[i + 2], 15, 718787259)
    b = ii(b, c, d, a, x[i + 9], 21, -343485551)

    a = addUnsigned(a, olda)
    b = addUnsigned(b, oldb)
    c = addUnsigned(c, oldc)
    d = addUnsigned(d, oldd)
  }

  return (wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d)).toLowerCase()
}

export default function MD5Hasher() {
  const [inputText, setInputText] = useState('')
  const [outputHash, setOutputHash] = useState('')
  const [showInput, setShowInput] = useState(true)
  const [hashHistory, setHashHistory] = useState<Array<{input: string, hash: string, timestamp: string}>>([])

  const handleHash = () => {
    if (!inputText.trim()) {
      return
    }

    const hash = md5(inputText)
    setOutputHash(hash)
    
    // 添加到历史记录
    const newRecord = {
      input: inputText,
      hash: hash,
      timestamp: new Date().toLocaleString('zh-CN')
    }
    setHashHistory(prev => [newRecord, ...prev.slice(0, 4)]) // 保留最近5条记录
  }

  const handleClear = () => {
    setInputText('')
    setOutputHash('')
  }

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  const handleClearHistory = () => {
    setHashHistory([])
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white mr-4">
            <Hash className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-4xl font-bold mb-2">MD5 哈希加密</h1>
            <p className="text-muted-foreground">
              将任意文本转换为 MD5 哈希值，常用于数据完整性验证
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 主要功能区域 */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="h-5 w-5" />
                MD5 加密工具
              </CardTitle>
              <CardDescription>
                输入文本内容，生成对应的 MD5 哈希值
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* 输入区域 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="input">输入文本</Label>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowInput(!showInput)}
                    className="h-auto p-1"
                  >
                    {showInput ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                <Textarea
                  id="input"
                  placeholder="请输入要加密的文本内容..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[120px] resize-none"
                  type={showInput ? "text" : "password"}
                />
                <div className="text-sm text-muted-foreground">
                  字符数: {inputText.length}
                </div>
              </div>

              {/* 输出区域 */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="output">MD5 哈希值</Label>
                  {outputHash && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(outputHash)}
                      className="h-auto p-1"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <Input
                  id="output"
                  placeholder="MD5 哈希值将显示在这里..."
                  value={outputHash}
                  readOnly
                  className="font-mono bg-muted/50"
                />
                <div className="text-sm text-muted-foreground">
                  长度: {outputHash.length} 字符
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-3 justify-center">
                <Button onClick={handleHash} className="px-8" disabled={!inputText.trim()}>
                  <Hash className="h-4 w-4 mr-2" />
                  生成 MD5
                </Button>
                <Button variant="outline" onClick={handleClear}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  清空
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 历史记录侧边栏 */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">加密历史</CardTitle>
                {hashHistory.length > 0 && (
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
                最近的加密记录
              </CardDescription>
            </CardHeader>
            <CardContent>
              {hashHistory.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  暂无加密记录
                </p>
              ) : (
                <div className="space-y-3">
                  {hashHistory.map((record, index) => (
                    <div key={index} className="p-3 rounded-lg border bg-muted/20">
                      <div className="text-xs text-muted-foreground mb-1">
                        {record.timestamp}
                      </div>
                      <div className="text-sm mb-2 break-all">
                        <span className="font-medium">原文:</span> {record.input.slice(0, 20)}{record.input.length > 20 ? '...' : ''}
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="text-xs font-mono bg-background px-2 py-1 rounded flex-1 break-all">
                          {record.hash}
                        </code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(record.hash)}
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
                点击测试常用文本的 MD5 值
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  'hello',
                  'password',
                  '123456',
                  'admin',
                  '你好世界'
                ].map((text) => (
                  <Button
                    key={text}
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setInputText(text)
                      const hash = md5(text)
                      setOutputHash(hash)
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
          <CardTitle className="text-lg">关于 MD5</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">什么是 MD5？</h4>
            <p className="text-sm text-muted-foreground">
              MD5（Message-Digest Algorithm 5）是一种广泛使用的密码散列函数，
              可以产生出一个128位（16字节）的散列值，用于确保信息传输完整一致。
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-2">主要特点</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 固定长度：无论输入多长，输出都是32位十六进制字符</li>
              <li>• 不可逆：无法从 MD5 值反推出原始内容</li>
              <li>• 雪崩效应：输入微小变化会导致输出巨大差异</li>
              <li>• 确定性：相同输入总是产生相同输出</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">常见用途</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 文件完整性验证</li>
              <li>• 密码存储（已不推荐用于安全场景）</li>
              <li>• 数据去重</li>
              <li>• 数字签名</li>
            </ul>
          </div>
          <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">
              <strong>安全提示：</strong> MD5 已被发现存在碰撞漏洞，不建议用于安全敏感的场景。
              对于密码存储等安全用途，建议使用 SHA-256 或更安全的哈希算法。
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}