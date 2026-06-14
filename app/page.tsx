"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Card, Space, Button } from "antd";
import useStoreModules from "./store";
const { useStore, useStoreCurrent } = useStoreModules;

export default function Home() {
	const bears = useStore((state: any) => state.bears);
	const increase = useStore((state: any) => state.increasePopulation);
	const key = useStoreCurrent((state: any) => state.key);
	const updateKey = useStoreCurrent((state: any) => state.updateKey);
	return (
		<Space vertical size={20}>
			<Card title="Default card" extra={<Button onClick={increase}>incBears</Button>}>
				<p>{bears} bears</p>
				<p>Card content 2</p>
				<p>Card content 3</p>
			</Card>
			<Card size="small" title="Small card" extra={<Link href="/page2" onClick={() => updateKey('page2')}>Go to Page 2</Link>} style={{ width: 300 }}>
				<p>Small card content 1</p>
				<p>Small card content 2</p>
			</Card>
		</Space>
	);
}
