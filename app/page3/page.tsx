"use client";
import React, { useState } from "react";
import { Button, Modal, Table } from "antd";
import useStoreModules from "../store";
const { useStoreUsers } = useStoreModules;

export default function Home() {
	const getTop2Users = useStoreUsers((state: any) => state.getTop2Users);
	const top2users = getTop2Users();

	const [isModalOpen, setIsModalOpen] = useState(false);

	const showModal = () => {
		setIsModalOpen(true);
	};

	const handleOk = () => {
		setIsModalOpen(false);
	};

	const handleCancel = () => {
		setIsModalOpen(false);
	};


	return (
		<>
			<Button type="primary" onClick={showModal}>
				Show Top2Users
			</Button>
			<Modal title="Top 2 Users" open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
				<Table dataSource={top2users}
					rowKey="id"
					columns={[
						{ title: 'ID', dataIndex: 'id', key: 'id' },
						{ title: 'Name', dataIndex: 'name', key: 'name' },
						{ title: 'Email', dataIndex: 'email', key: 'email' }
					]} 
				/>
			</Modal>
		</>
	);
}
