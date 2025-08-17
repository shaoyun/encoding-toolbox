'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Hash, FileText, Menu, X, QrCode } from 'lucide-react'

interface HeaderProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export default function Header({ activeTab, onTabChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const tabs = [
    {
      id: 'base64',
      name: 'Base64 编解码',
      icon: FileText,
      description: '文本与Base64互转'
    },
    {
      id: 'md5',
      name: 'MD5 加密',
      icon: Hash,
      description: 'MD5哈希加密'
    },
    {
      id: 'qrcode',
      name: '二维码生成',
      icon: QrCode,
      description: '文本转二维码'
    }
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Hash className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">编码工具箱</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                在线编码解码工具集合
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "ghost"}
                  onClick={() => onTabChange(tab.id)}
                  className="flex items-center space-x-2 h-auto py-2 px-4"
                >
                  <Icon className="h-4 w-4" />
                  <div className="text-left">
                    <div className="text-sm font-medium">{tab.name}</div>
                    <div className="text-xs opacity-70">{tab.description}</div>
                  </div>
                </Button>
              )
            })}
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <Card className="md:hidden mt-2 mb-4 p-2">
            <nav className="flex flex-col space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    onClick={() => {
                      onTabChange(tab.id)
                      setMobileMenuOpen(false)
                    }}
                    className="flex items-center space-x-3 h-auto py-3 px-3 justify-start"
                  >
                    <Icon className="h-5 w-5" />
                    <div className="text-left">
                      <div className="text-sm font-medium">{tab.name}</div>
                      <div className="text-xs text-muted-foreground">{tab.description}</div>
                    </div>
                  </Button>
                )
              })}
            </nav>
          </Card>
        )}
      </div>
    </header>
  )
}