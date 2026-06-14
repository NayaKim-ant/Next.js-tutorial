'use client'

import Link from 'next/link';
import React, { useState } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  VideoCameraOutlined,
  UploadOutlined,
  PieChartOutlined,
} from '@ant-design/icons';
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Breadcrumb, Layout, Menu, theme, MenuProps, Button } from 'antd';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import UseStoreModules from './store';
const { useStore, useStoreCurrent } = UseStoreModules;
const { Header, Content, Sider, Footer } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
	{
		label: (<Link href="/">Page</Link>),
		key: 'page',
    icon: <UserOutlined />,
	},
	{
		label: (<Link href="/page1">Page1</Link>),
		key: 'page1',
    icon: <VideoCameraOutlined />,
	},
	{
		label: (<Link href="/page2">Page2</Link>),
		key: 'page2',
    icon: <UploadOutlined />,
	},
	{
		label: (<Link href="/page3">Page3</Link>),
		key: 'page3',
    icon: <PieChartOutlined />,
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
  // const [current, setCurrent] = useState('page');
  
const key = useStoreCurrent((state: any) => state.key);
const updateKey = useStoreCurrent((state: any) => state.updateKey);

  const [collapsed, setCollapsed] = useState(false);
  const onClick: MenuProps['onClick'] = (e) => {
    console.log('click ', e);
    updateKey(e.key);
  };
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const bears = useStore((state: any) => state.bears);
  
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AntdRegistry>
          <Layout>
            <Sider style={{ background: colorBgContainer }}
              trigger={null} collapsible collapsed={collapsed}>
                <Menu
                  mode="inline"
                  onClick={onClick}
                  selectedKeys={[key]}
                  // </Sider>defaultSelectedKeys={['page']}
                  style={{ height: '100%', borderInlineEnd: 0}}
                  items={items}
                  />
              </Sider>
              <Layout>
            <Header style={{ display: 'flex', alignItems: 'left'}}>
              <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 64,
                height: 64,
                color: "#fff",
              }}
              />
              <Menu
              theme="dark"
              onClick={onClick}
              mode="horizontal"
              // defaultSelectedKeys={['page']}
              selectedKeys={[key]}
              items={items}
              style={{ flex: 1, minWidth: 0 }}
              />
            </Header>
              <Content style={{ padding: '0 24px 24px' }}>
              <Breadcrumb
              style={{ margin: '16px 0 '}}
              items={[{ title: `${key}` }, ]}
              />
              <p>{bears} bears</p>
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
            </Layout>
          </AntdRegistry>
        </body>
    </html>
  );
}
