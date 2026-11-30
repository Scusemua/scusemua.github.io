'use client';

import React from "react";
import {motion, useScroll, useTransform} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {Fab, Stack} from "@mui/material";
import {ArrowBack, GitHub, OndemandVideo, Description} from "@mui/icons-material";
import wukongLogo from "@images/logos/wukong_logo.webp";

const GRADIENT = "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

const sectionStyle: React.CSSProperties = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "4rem 2rem",
    position: "relative",
    overflow: "hidden",
};

const fadeUp = {
    hidden: {opacity: 0, y: 60},
    visible: {opacity: 1, y: 0},
};

const fadeIn = {
    hidden: {opacity: 0},
    visible: {opacity: 1},
};

const slideLeft = {
    hidden: {opacity: 0, x: -80},
    visible: {opacity: 1, x: 0},
};

const slideRight = {
    hidden: {opacity: 0, x: 80},
    visible: {opacity: 1, x: 0},
};

const scaleUp = {
    hidden: {opacity: 0, scale: 0.8},
    visible: {opacity: 1, scale: 1},
};

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

function HeroSection() {
    const ref = React.useRef<HTMLDivElement>(null);
    const {scrollYProgress} = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.9]);
    const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

    return (
        <div ref={ref} style={{...sectionStyle, background: "#07060d", minHeight: "100vh"}}>
            <motion.div
                style={{opacity, scale, y, textAlign: "center"}}
            >
                <motion.div
                    initial={{opacity: 0, scale: 0.7}}
                    animate={{opacity: 1, scale: 1}}
                    transition={{duration: 0.8, ease: "easeOut"}}
                    style={{marginBottom: "2rem"}}
                >
                    <Image
                        src={wukongLogo}
                        alt="Wukong Logo"
                        width={500}
                        height={200}
                        style={{objectFit: "contain", maxWidth: "90vw", height: "auto"}}
                        priority
                    />
                </motion.div>

                <motion.p
                    initial={{opacity: 0, y: 20}}
                    animate={{opacity: 1, y: 0}}
                    transition={{delay: 0.5, duration: 0.6}}
                    style={{
                        color: "#a0a0b8",
                        fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
                        maxWidth: "600px",
                        lineHeight: 1.7,
                        margin: "0 auto",
                    }}
                >
                    A scalable, high-performance, and locality-aware serverless DAG engine
                </motion.p>

                <motion.div
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{delay: 1.2, duration: 0.8}}
                    style={{marginTop: "4rem"}}
                >
                    <motion.div
                        animate={{y: [0, 10, 0]}}
                        transition={{repeat: Infinity, duration: 1.8, ease: "easeInOut"}}
                        style={{color: "#667eea", fontSize: "2rem"}}
                    >
                        ↓
                    </motion.div>
                    <p style={{color: "#555", fontSize: "0.85rem", marginTop: "0.5rem"}}>Scroll to explore</p>
                </motion.div>
            </motion.div>
        </div>
    );
}

function ProblemSection() {
    return (
        <div style={{...sectionStyle, background: "#0b0a14"}}>
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.4}}
                style={{maxWidth: "900px", textAlign: "center"}}
            >
                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.6}}
                    style={{
                        color: "#667eea",
                        textTransform: "uppercase",
                        letterSpacing: "0.2em",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        marginBottom: "1.5rem",
                    }}
                >
                    The Problem
                </motion.p>

                <motion.h2
                    variants={fadeUp}
                    transition={{duration: 0.7}}
                    style={{
                        color: "#e8e8f0",
                        fontSize: "clamp(1.8rem, 4vw, 3rem)",
                        fontWeight: 700,
                        lineHeight: 1.2,
                        margin: "0 0 2rem",
                    }}
                >
                    Serverless computing meets{" "}
                    <span style={{
                        background: GRADIENT,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}>
                        parallel computing
                    </span>
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.7}}
                    style={{
                        color: "#9090a8",
                        fontSize: "clamp(1rem, 2vw, 1.25rem)",
                        lineHeight: 1.8,
                        maxWidth: "750px",
                        margin: "0 auto",
                    }}
                >
                    Serverless computing is increasingly being used for parallel computing,
                    which have traditionally been implemented as stateful applications.
                    But executing complex, burst-parallel workloads on serverless platforms
                    introduces fundamental challenges.
                </motion.p>
            </motion.div>
        </div>
    );
}

function ChallengeSection() {
    return (
        <div style={{
            ...sectionStyle,
            background: "linear-gradient(180deg, #0b0a14 0%, #0f0e1a 100%)",
        }}>
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.3}}
                style={{maxWidth: "1100px", width: "100%"}}
            >
                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.6}}
                    style={{
                        color: "#667eea",
                        textTransform: "uppercase",
                        letterSpacing: "0.2em",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        marginBottom: "1.5rem",
                        textAlign: "center",
                    }}
                >
                    The Challenge
                </motion.p>

                <motion.h2
                    variants={fadeUp}
                    transition={{duration: 0.7}}
                    style={{
                        color: "#e8e8f0",
                        fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                        fontWeight: 700,
                        lineHeight: 1.3,
                        textAlign: "center",
                        margin: "0 auto 3rem",
                        maxWidth: "850px",
                    }}
                >
                    Executing complex DAG jobs at massive scale
                </motion.h2>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "2rem",
                    width: "100%",
                    maxWidth: "900px",
                    margin: "0 auto",
                }}>
                    {[
                        {
                            title: "Rapid Scaling",
                            description: "Serverless frameworks must rapidly scale to handle burst-parallel workloads with thousands of concurrent tasks.",
                        },
                        {
                            title: "High-Throughput Scheduling",
                            description: "Tasks must be scheduled at high throughput to keep pace with the parallelism of the computation.",
                        },
                        {
                            title: "Data Movement",
                            description: "Minimizing data movement across tasks is critical for performance — shuffling data between executors is expensive.",
                        },
                    ].map((item, i) => (
                        <motion.div
                            key={item.title}
                            variants={fadeUp}
                            transition={{duration: 0.6, delay: i * 0.15}}
                            style={{
                                background: "rgba(102, 126, 234, 0.06)",
                                border: "1px solid rgba(102, 126, 234, 0.15)",
                                borderRadius: "16px",
                                padding: "2rem",
                            }}
                        >
                            <h3 style={{
                                color: "#c4c4e0",
                                fontSize: "1.2rem",
                                fontWeight: 600,
                                marginBottom: "0.75rem",
                                marginTop: 0,
                            }}>
                                {item.title}
                            </h3>
                            <p style={{
                                color: "#8080a0",
                                fontSize: "1rem",
                                lineHeight: 1.7,
                                margin: 0,
                            }}>
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

function SolutionSection() {
    return (
        <div style={{
            ...sectionStyle,
            background: "#0f0e1a",
        }}>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.4}}
                style={{textAlign: "center", maxWidth: "900px"}}
            >
                <motion.p
                    variants={fadeIn}
                    transition={{duration: 0.5}}
                    style={{
                        color: "#667eea",
                        textTransform: "uppercase",
                        letterSpacing: "0.2em",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        marginBottom: "2rem",
                    }}
                >
                    The Insight
                </motion.p>

                <motion.h2
                    variants={scaleUp}
                    transition={{duration: 0.8, ease: "easeOut"}}
                    style={{
                        fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
                        fontWeight: 800,
                        lineHeight: 1.1,
                        margin: "0 0 2rem",
                        background: GRADIENT,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                    }}
                >
                    Decentralized
                    <br/>
                    Scheduling
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.7, delay: 0.3}}
                    style={{
                        color: "#9090a8",
                        fontSize: "clamp(1rem, 2vw, 1.25rem)",
                        lineHeight: 1.8,
                        maxWidth: "700px",
                        margin: "0 auto 2.5rem",
                    }}
                >
                    Rather than relying on a single centralized scheduler, Wukong distributes
                    scheduling across Lambda executors themselves — enabling tasks to be
                    scheduled <em style={{color: "#b0b0d0"}}>in parallel</em>, reducing resource
                    contention, and making task scheduling locality-aware.
                </motion.p>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{once: true, amount: 0.5}}
                    style={{
                        display: "flex",
                        gap: "1rem",
                        justifyContent: "center",
                        flexWrap: "wrap",
                    }}
                >
                    {["Parallel Scheduling", "Reduced Contention", "Data Locality", "Auto-Elasticity"].map((label) => (
                        <motion.span
                            key={label}
                            variants={fadeUp}
                            transition={{duration: 0.4}}
                            style={{
                                background: "rgba(102, 126, 234, 0.12)",
                                border: "1px solid rgba(102, 126, 234, 0.25)",
                                borderRadius: "999px",
                                padding: "0.6rem 1.4rem",
                                color: "#a0a0d0",
                                fontSize: "0.9rem",
                                fontWeight: 500,
                            }}
                        >
                            {label}
                        </motion.span>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
}

function BenefitsSection() {
    const benefits = [
        {
            icon: "🎯",
            title: "Enhanced Data Locality",
            description: "Tasks are scheduled on executors that already hold the required data, eliminating costly data transfers.",
        },
        {
            icon: "📉",
            title: "Reduced Network I/O",
            description: "Network I/O is reduced by multiple orders of magnitude compared to centralized approaches.",
        },
        {
            icon: "⚡",
            title: "Automatic Elasticity",
            description: "Resources scale automatically with workload demands — no manual provisioning required.",
        },
        {
            icon: "💰",
            title: "Cost Effective",
            description: "Pay only for the compute you use. Wukong achieves 92.96% tenant-side cost savings.",
        },
    ];

    return (
        <div style={{
            ...sectionStyle,
            background: "linear-gradient(180deg, #0f0e1a 0%, #0b0a14 100%)",
        }}>
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.2}}
                style={{maxWidth: "1100px", width: "100%"}}
            >
                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.6}}
                    style={{
                        color: "#667eea",
                        textTransform: "uppercase",
                        letterSpacing: "0.2em",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        marginBottom: "1.5rem",
                        textAlign: "center",
                    }}
                >
                    Key Benefits
                </motion.p>

                <motion.h2
                    variants={fadeUp}
                    transition={{duration: 0.7}}
                    style={{
                        color: "#e8e8f0",
                        fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                        fontWeight: 700,
                        textAlign: "center",
                        marginBottom: "3rem",
                        marginTop: 0,
                    }}
                >
                    Why decentralized scheduling wins
                </motion.h2>

                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "1.5rem",
                    maxWidth: "1000px",
                    margin: "0 auto",
                }}>
                    {benefits.map((benefit, i) => (
                        <motion.div
                            key={benefit.title}
                            variants={slideLeft}
                            transition={{duration: 0.5, delay: i * 0.12}}
                            whileHover={{
                                y: -8,
                                transition: {duration: 0.2},
                            }}
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.06)",
                                borderRadius: "20px",
                                padding: "2rem",
                                cursor: "default",
                            }}
                        >
                            <div style={{fontSize: "2.5rem", marginBottom: "1rem"}}>{benefit.icon}</div>
                            <h3 style={{
                                color: "#d0d0e8",
                                fontSize: "1.15rem",
                                fontWeight: 600,
                                marginBottom: "0.75rem",
                                marginTop: 0,
                            }}>
                                {benefit.title}
                            </h3>
                            <p style={{
                                color: "#7878a0",
                                fontSize: "0.95rem",
                                lineHeight: 1.7,
                                margin: 0,
                            }}>
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}

function StatCard({value, label, delay}: { value: string; label: string; delay: number }) {
    return (
        <motion.div
            variants={scaleUp}
            transition={{duration: 0.6, delay}}
            style={{
                textAlign: "center",
                padding: "2rem 1rem",
            }}
        >
            <div style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: 800,
                background: GRADIENT,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                lineHeight: 1.1,
                marginBottom: "0.75rem",
                whiteSpace: "nowrap",
            }}>
                {value}
            </div>
            <p style={{
                color: "#8080a0",
                fontSize: "1rem",
                margin: 0,
                lineHeight: 1.5,
            }}>
                {label}
            </p>
        </motion.div>
    );
}

function ResultsSection() {
    return (
        <div style={{
            ...sectionStyle,
            background: "#0b0a14",
        }}>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.3}}
                style={{maxWidth: "1100px", width: "100%", textAlign: "center"}}
            >
                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.6}}
                    style={{
                        color: "#667eea",
                        textTransform: "uppercase",
                        letterSpacing: "0.2em",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        marginBottom: "1.5rem",
                    }}
                >
                    Results
                </motion.p>

                <motion.h2
                    variants={fadeUp}
                    transition={{duration: 0.7}}
                    style={{
                        color: "#e8e8f0",
                        fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                        fontWeight: 700,
                        marginBottom: "1rem",
                        marginTop: 0,
                    }}
                >
                    Performance that speaks for itself
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.7, delay: 0.1}}
                    style={{
                        color: "#8080a0",
                        fontSize: "1.1rem",
                        marginBottom: "3rem",
                        maxWidth: "650px",
                        margin: "0 auto 3rem",
                    }}
                >
                    Deployed on AWS Lambda, Wukong delivers transformative improvements
                    across every dimension.
                </motion.p>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{once: true, amount: 0.4}}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: "2rem 1rem",
                        maxWidth: "900px",
                        margin: "0 auto",
                    }}
                >
                    <StatCard value="68.17×" label="Faster execution" delay={0}/>
                    <StatCard value="10²–10³×" label="Less network I/O" delay={0.12}/>
                    <StatCard value="92.96%" label="Cost savings" delay={0.24}/>
                    <StatCard value="Near-ideal" label="Scalability" delay={0.36}/>
                </motion.div>
            </motion.div>
        </div>
    );
}

function ImplementationSection() {
    return (
        <div style={{
            ...sectionStyle,
            background: "linear-gradient(180deg, #0b0a14 0%, #0f0e1a 100%)",
            minHeight: "70vh",
        }}>
            <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.4}}
                style={{maxWidth: "800px", textAlign: "center"}}
            >
                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.6}}
                    style={{
                        color: "#667eea",
                        textTransform: "uppercase",
                        letterSpacing: "0.2em",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        marginBottom: "1.5rem",
                    }}
                >
                    Implementation
                </motion.p>

                <motion.h2
                    variants={fadeUp}
                    transition={{duration: 0.7}}
                    style={{
                        color: "#e8e8f0",
                        fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                        fontWeight: 700,
                        marginBottom: "2rem",
                        marginTop: 0,
                    }}
                >
                    Built on AWS Lambda
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.7}}
                    style={{
                        color: "#9090a8",
                        fontSize: "clamp(1rem, 2vw, 1.15rem)",
                        lineHeight: 1.8,
                        marginBottom: "2.5rem",
                    }}
                >
                    Wukong is implemented and deployed on AWS Lambda, leveraging serverless
                    functions as distributed executors. Each Lambda function acts as both a
                    worker and a scheduler, enabling fully decentralized task coordination
                    with no dedicated scheduling infrastructure.
                </motion.p>

                <motion.div
                    variants={fadeUp}
                    transition={{duration: 0.6}}
                    style={{
                        display: "flex",
                        gap: "0.75rem",
                        justifyContent: "center",
                        flexWrap: "wrap",
                    }}
                >
                    {["AWS Lambda", "Python", "Dask", "Redis", "AWS Fargate"].map((tech) => (
                        <span
                            key={tech}
                            style={{
                                background: "rgba(102, 126, 234, 0.08)",
                                border: "1px solid rgba(102, 126, 234, 0.2)",
                                borderRadius: "8px",
                                padding: "0.5rem 1rem",
                                color: "#9090b8",
                                fontSize: "0.9rem",
                            }}
                        >
                            {tech}
                        </span>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
}

function CTASection() {
    const linkStyle: React.CSSProperties = {
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.9rem 1.8rem",
        borderRadius: "12px",
        fontSize: "1rem",
        fontWeight: 600,
        textDecoration: "none",
        transition: "transform 0.2s, box-shadow 0.2s",
    };

    return (
        <div style={{
            ...sectionStyle,
            background: "#0f0e1a",
            minHeight: "60vh",
        }}>
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.5}}
                style={{textAlign: "center"}}
            >
                <motion.h2
                    variants={fadeUp}
                    transition={{duration: 0.7}}
                    style={{
                        color: "#e8e8f0",
                        fontSize: "clamp(1.6rem, 3.5vw, 2.5rem)",
                        fontWeight: 700,
                        marginBottom: "1rem",
                        marginTop: 0,
                    }}
                >
                    Explore Wukong
                </motion.h2>

                <motion.p
                    variants={fadeUp}
                    transition={{duration: 0.6, delay: 0.1}}
                    style={{
                        color: "#8080a0",
                        fontSize: "1.1rem",
                        marginBottom: "2.5rem",
                        maxWidth: "500px",
                        margin: "0 auto 2.5rem",
                    }}
                >
                    Read the paper, explore the code, or watch the presentation.
                </motion.p>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{once: true}}
                >
                    <Stack
                        direction={{xs: "column", sm: "row"}}
                        spacing={2}
                        justifyContent="center"
                        alignItems="center"
                    >
                        <motion.a
                            variants={fadeUp}
                            transition={{duration: 0.5}}
                            href="https://arxiv.org/abs/2010.07268"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                ...linkStyle,
                                background: GRADIENT,
                                color: "#fff",
                            }}
                            whileHover={{scale: 1.05}}
                            whileTap={{scale: 0.98}}
                        >
                            <Description fontSize="small"/>
                            Read the Paper
                        </motion.a>
                        <motion.a
                            variants={fadeUp}
                            transition={{duration: 0.5}}
                            href="https://github.com/ds2-lab/Wukong/tree/socc2020"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                ...linkStyle,
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.12)",
                                color: "#c0c0d8",
                            }}
                            whileHover={{scale: 1.05}}
                            whileTap={{scale: 0.98}}
                        >
                            <GitHub fontSize="small"/>
                            View Source
                        </motion.a>
                        <motion.a
                            variants={fadeUp}
                            transition={{duration: 0.5}}
                            href="https://youtu.be/W0tENnx_58I"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                ...linkStyle,
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.12)",
                                color: "#c0c0d8",
                            }}
                            whileHover={{scale: 1.05}}
                            whileTap={{scale: 0.98}}
                        >
                            <OndemandVideo fontSize="small"/>
                            Watch Talk
                        </motion.a>
                    </Stack>
                </motion.div>
            </motion.div>
        </div>
    );
}

export default function WukongPage() {
    return (
        <div style={{
            background: "#07060d",
            color: "#e8e8f0",
            fontFamily: "var(--font-roboto), sans-serif",
            overflowX: "hidden",
        }}>
            <Fab
                color="info"
                aria-label="Go back"
                component={Link}
                href="/"
                sx={{
                    position: "fixed",
                    bottom: "2rem",
                    right: "2rem",
                    zIndex: 100,
                }}
            >
                <ArrowBack/>
            </Fab>

            <HeroSection/>
            <ProblemSection/>
            <ChallengeSection/>
            <SolutionSection/>
            <BenefitsSection/>
            <ResultsSection/>
            <ImplementationSection/>
            <CTASection/>

            <footer style={{
                textAlign: "center",
                padding: "3rem 2rem",
                color: "#4a4a6a",
                fontSize: "0.85rem",
                background: "#07060d",
            }}>
                Published at ACM SoCC 2020 &middot; arXiv:2010.07268
            </footer>
        </div>
    );
}
