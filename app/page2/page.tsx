"use client";
import React, { useState, useEffect } from "react";
import { Table, Progress, Badge, Card, Space, Typography, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import useStoreModules from "../store";
import type { User } from "../store";
const { useStoreUsers } = useStoreModules;

const { Title } = Typography;

const UserDashboard: React.FC = () => {
	const [data, setData] = useState<User[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [progress, setProgress] = useState<number>(0);

	const UpdateUsers = useStoreUsers((state: any) => state.updateUsers);
	useEffect(() => {
		const timer = setInterval(() => {
			setProgress((prev) => (prev >= 90 ? 90 : prev +15));
			}, 100);

		const fetchUsers = async () => {
			try {
				const response = await fetch('https://jsonplaceholder.typicode.com/users');
				if (!response.ok) throw new Error('데이터를 가져오는 데 실패했습니다.');

				const result: User[] = await response.json();

				setTimeout(() => {
					clearInterval(timer);
					setProgress(100);
					setData(result);
					UpdateUsers(result);
					setLoading(false);
				}, 600);   
			} catch (error) {
				clearInterval(timer);
				if (error instanceof Error) {
					message.error(error.message);
				}
			}
		};

		fetchUsers();

		return () => clearInterval(timer);
	}, []);

	const columns: ColumnsType<User> = [
		{ title: 'ID', dataIndex: 'id', key: 'id', width: 70 },
		{ title: 'Name', dataIndex: 'name', key: 'name' },
		{ title: 'Email', dataIndex: 'email', key: 'email' },
		{ title: 'City', dataIndex: ['address', 'city'], key: 'city' },
	];

	const badgeStatus = loading ? 'processing' : 'success';
	const badgeText = loading ? '데이터 동기화 중...' : '동기화 완료';

	return (
		<Card style={{ maxWidth: 800, margin: '20px auto', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
			<Space orientation="vertical" size="large" style={{ width: '100%' }}>
				<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
					<Title level={3} style={{ margin: 0 }}>사용자 대시보드</Title>
					<Badge status={badgeStatus} text={badgeText} />
				</div>
				
				{loading && <Progress percent={progress} status="active" strokeColor={{ '0%': '#108ee9', '100%': '#87d068' }} />}

				<Table<User>
					dataSource={data}
					columns={columns}
					rowKey="id"
					loading={loading}
					pagination={{ pageSize: 5 }}
					size="middle"
					/>
			</Space>
		</Card>
	);
};

export default UserDashboard;  