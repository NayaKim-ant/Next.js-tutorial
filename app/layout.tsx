'use client'

import Link from 'next/link';
import React, { useState } from 'react';
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Breadcrumb, Layout, Menu, theme, MenuProps } from 'antd';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const { Header, Content, Sider, Footer } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
	{
		label: (<Link href="/">Page</Link>),
		key: 'page',
	},
	{
		label: (<Link href="/page1">Page1</Link>),
		key: 'page1',
	},
	{
		label: (<Link href="/page2">Page2</Link>),
		key: 'page2',
	},
	{
		label: (<Link href="/page3">Page3</Link>),
		key: 'page3',
	}
]

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [current, setCurrent] = useState('page');
  const onClick: MenuProps['onClick'] = (e) => {
    console.log('click ', e);
    setCurrent(e.key);
  };
  
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AntdRegistry>
        <Layout>
          <Header style={{ display: 'flex', alignItems: 'center'}}>
            <div className='demo-logo' />
            <Menu
            theme="dark"
            onClick={onClick}
            mode="horizontal"
            // defaultSelectedKeys={['page']}
            selectedKeys={[current]}
            items={items}
            style={{ flex: 1, minWidth: 0 }}
            />
          </Header>
          <Content style={{ padding: '0 48px' }}>
            <Breadcrumb
            style={{ margin: '16px 0 '}}
            items={[{ title: `${current}` }, ]}
            />
            <div
            style={{
              background: colorBgContainer,
              minHeight: 280,
              padding: 24,
              borderRadius: borderRadiusLG,
            }}
            >
              {children}
            </div>
          </Content>
          <Footer style={{ textAlign: 'center' }}>Naya Kim @2026</Footer>
          </Layout>
          </AntdRegistry>
        </body>
    </html>
  );
}
