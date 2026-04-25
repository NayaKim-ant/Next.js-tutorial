"use client";
import Image from "next/image";
import { Button, ConfigProvider, Col, Row, Grid, Tag } from "antd";
import {
	DownloadOutlined,
	PieChartFilled,
	AntDesignOutlined,
} from "@ant-design/icons";
import { createStyles } from "antd-style";
import React, { useState } from "react";
const usestyle = createStyles(({ prefixCls, css }) => ({
	linearGradientButton: css`
		&.${prefixCls}-btn-primary:not([disabled]):not(.${prefixCls}-btn-loading) {
			> span {
				position: relative;
			}
			&::before {
				content: "";
				background: linear-gradient(
					45deg,
					#ff6b6b,
					#f06595,
					#cc5de8,
					#845ef7,
					#5c7cfa,
					#339af0,
					#22b8cf,
					#20c997,
					#51cf66,
					#94d82d,
					#fcc419,
					#ff922b
				);
				position: absolute;
				top: -2px;
				inset: -1px;
				opacity: 0.8;
				transition: all 0.3s;
				border-radius: inherit;
			}
			&:hover::before {
				opacity: 0;
			}
		}
	`,
}));

export default function Home1() {
	const [loadings, setLoadings] = useState<boolean[]>([]);
	const enterLoading = (index: number) => {
		console.log("Start loading: ", index);
		setLoadings((prevLoadings) => {
			const newLoadings = [...prevLoadings];
			newLoadings[index] = true;
			return newLoadings;
		});
		setTimeout(() => {
			setLoadings((prevLoadings) => {
				const newLoadings = [...prevLoadings];
				newLoadings[index] = false;
				return newLoadings;
			});
		}, 3000);
	};
	const { styles } = usestyle();
	const { useBreakpoint } = Grid;
	const screens = useBreakpoint();
	return (
		<div className="flex flex-col items-center justify-center">
			<main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
				<Image
					className="dark:invert"
					src="/next.svg"
					alt="Next.js logo"
					width={100}
					height={20}
					priority
				/>

				<div className="flex flex-col items-stretch gap-6 text-center sm:items-start sm:text-left">
					<Row>
						<Col span={32}>
							<h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
								To get started, edit the page.tsx file.
							</h1>
						</Col>
						<Col span={32}>
							<h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
								To get started, edit the page.tsx file.
							</h1>
						</Col>
					</Row>
					<Row gutter={{ xs: 8, sm: 16, md: 24, lg: 32 }}>
						<Col span={12}>
							<Button color="cyan" variant="outlined" loading>
								Ant Design Button
							</Button>
						</Col>
						<Col span={12}>
							<Button
								icon={<DownloadOutlined />}
								size="large"
								variant="dashed"
								color="orange"
								loading={loadings[1]}
								onClick={() => enterLoading(1)}></Button>
						</Col>
					</Row>
					<Row gutter={[16, 24]}>
						<Col span={8}>
							<Button
								icon={<PieChartFilled />}
								disabled={true}
								color="green"></Button>
						</Col>
						<Col span={8}>
							<Button type="text" variant="text" color="gold" size="small">
								Text button
							</Button>
						</Col>
						<Col span={8}>
							<Button type="default" color="purple" ghost={true}>
								Ghost
							</Button>
						</Col>
					</Row>
					<Row>
						<Col span={12}>
							<Button block={true} color="geekblue" size="medium">
								Block Button
							</Button>
						</Col>
						<Col span={12}>
							<ConfigProvider
								button={{
									className: styles.linearGradientButton,
								}}>
								<Button
									type="primary"
									size="medium"
									icon={<AntDesignOutlined />}>
									Gradient
								</Button>
								<Button size="medium">Button</Button>
							</ConfigProvider>
						</Col>
					</Row>
					<Row>
						{[...Array(10)].map((_, index) => {
							const key = `col-${index}`;
							return (
								<Col
									key={key}
									xs={{ flex: "100%" }}
									sm={{ flex: "50%" }}
									md={{ flex: "40%" }}
									lg={{ flex: "20%" }}
									xl={{ flex: "10%" }}>
									<Button variant="filled" color="volcano" size="small">
										Column {index + 1}
									</Button>
								</Col>
							);
						})}
					</Row>
					<p>
						Current break point:{" "}
						{Object.entries(screens)
							.filter((screen) => screen[1])
							.map((screen) => (
								<Tag color="cyan" key={screen[0]}>
									{screen[0]}
								</Tag>
							))}
					</p>
				</div>
				<div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
					<a
						className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
						href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
						target="_blank"
						rel="noopener noreferrer">
						<Image
							className="dark:invert"
							src="/vercel.svg"
							alt="Vercel logomark"
							width={16}
							height={16}
						/>
						Deploy Now
					</a>
					<a
						className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
						href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
						target="_blank"
						rel="noopener noreferrer">
						Documentation
					</a>
				</div>
			</main>
		</div>
	);
}
