"use client";
import React, { useState } from "react";
import { Card, Modal } from "antd";

const { Meta } = Card;

export default function Home() {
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
		<Card
		hoverable
		onClick={showModal}
		style={{ width: 240 }}
		>
			<Meta title="Simple doodle" description="character design" />
			<a href="https://www.instagram.com/can_ants_draw/" target="_blank" rel="noopener noreferrer">
				Instagram
			</a>
		</Card>
		<Modal title="Modal" open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
			<p>Some contents...</p>
			<p>Some contents...</p>
			<p>Some contents...</p>
			<img
			draggable={false}
			alt="artwork"
			src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4eM9Ez5rXXiPYRUdKWbX92zjQmzzQRmfO6A&s"
			/>
		</Modal>
		</>
	);
}
