'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/layout/header'
import Base64Converter from '@/components/base64-converter'
import MD5Hasher from '@/components/md5-hasher'
import QRCodeGenerator from '@/components/qr-code-generator'

export default function Home() {
  const [activeTab, setActiveTab] = useState('base64')

  // Tab titles mapping
  const tabTitles = {
    base64: 'Base64 编解码 - 编码工具箱',
    md5: 'MD5 加密 - 编码工具箱',
    qrcode: '二维码生成 - 编码工具箱'
  }

  // Update document title when active tab changes
  useEffect(() => {
    document.title = tabTitles[activeTab as keyof typeof tabTitles] || '编码工具箱'
  }, [activeTab])

  const renderContent = () => {
    switch (activeTab) {
      case 'base64':
        return <Base64Converter />
      case 'md5':
        return <MD5Hasher />
      case 'qrcode':
        return <QRCodeGenerator />
      default:
        return <Base64Converter />
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="pt-6">
        {renderContent()}
      </div>
    </main>
  )
}