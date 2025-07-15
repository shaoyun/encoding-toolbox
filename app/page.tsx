'use client'

import { useState } from 'react'
import Header from '@/components/layout/header'
import Base64Converter from '@/components/base64-converter'
import MD5Hasher from '@/components/md5-hasher'

export default function Home() {
  const [activeTab, setActiveTab] = useState('base64')

  const renderContent = () => {
    switch (activeTab) {
      case 'base64':
        return <Base64Converter />
      case 'md5':
        return <MD5Hasher />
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