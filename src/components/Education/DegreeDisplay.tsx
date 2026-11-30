import styles from "@src/styles/components/Education.module.scss";
import GMU_Logo from "@images/GMU_Logo.svg";

import React from "react";
import Typography from "@mui/material/Typography";
import {CourseInfo, DegreeInfo} from "@data/EducationData";
import {
    Avatar,
    Button,
    Card,
    CardActionArea, CardActions,
    CardContent,
    CardMedia,
    List,
    ListItem, ListItemAvatar, ListItemText,
    Stack,
    Tooltip, useMediaQuery
} from "@mui/material";

import Image from "next/image";
import ArticleIcon from "@mui/icons-material/Article";
import {LibraryBooks} from "@mui/icons-material";
import theme from "@src/app/theme";
import SchoolIcon from "@mui/icons-material/School";
import Tiltable from "@src/components/Effects/Tiltable";
import {useSettings, CardStyle} from "@src/components/Context/SettingsContext";
import FlippableCard from "@src/components/Effects/FlippableCard";

interface CardStyleTokens {
    title: string;
    subject: string;
    institution: string;
    meta: string;
    thesis: string;
    button: string;
    buttonHover: string;
    listPrimary: string;
    listSecondary: string;
    avatarBg: string;
    avatarColor: string;
    listBg: string;
    cardBg: string;
    cardBgImage: string;
    borderTopColor: string;
    scssClass: string;
}

const styleTokens: Record<CardStyle, CardStyleTokens> = {
    'dark-glass': {
        title: '#EFF6EE',
        subject: 'rgba(255,255,255,0.92)',
        institution: 'rgba(255,255,255,0.75)',
        meta: 'rgba(255,255,255,0.65)',
        thesis: 'rgba(255,255,255,0.72)',
        button: '#90b0ff',
        buttonHover: '#b8ccff',
        listPrimary: 'rgba(255,255,255,0.92)',
        listSecondary: 'rgba(255,255,255,0.65)',
        avatarBg: 'rgba(255,255,255,0.08)',
        avatarColor: '#EFF6EE',
        listBg: 'transparent',
        cardBg: 'transparent',
        cardBgImage: 'none',
        borderTopColor: 'rgba(255,255,255,0.06)',
        scssClass: 'dark_glass',
    },
    'white': {
        title: 'text.primary',
        subject: 'text.secondary',
        institution: 'text.secondary',
        meta: 'text.secondary',
        thesis: 'text.secondary',
        button: '#3f51b5',
        buttonHover: '#5c6bc0',
        listPrimary: 'text.primary',
        listSecondary: 'text.secondary',
        avatarBg: '#e8eaf6',
        avatarColor: '#3f51b5',
        listBg: 'background.paper',
        cardBg: '#fff',
        cardBgImage: 'unset',
        borderTopColor: 'rgba(0,0,0,0.08)',
        scssClass: 'white',
    },
};

const ACTIVE_CARD_STYLE: CardStyle = 'dark-glass';

interface DegreeDisplayProps {
    degree: DegreeInfo;
    height?: string | number;
}

const downloadThesis = (filename: string) => {
    const link = document.createElement("a");
    link.download = filename;
    link.href = filename;
    link.click();
}

interface DegreeDisplaySideProps {
    degree: DegreeInfo;
    height?: number | string;
    variant: 'front' | 'back';
    is_xs?: boolean;
    is_xl?: boolean;
    handleClick: () => void;
}

const DoctorOfPhilosophy: string = "Doctor of Philosophy";

interface ThesisDisplayProps {
    degree: DegreeInfo;
    tokens: CardStyleTokens;
}

const ThesisDisplay: React.FunctionComponent<ThesisDisplayProps> = (props: ThesisDisplayProps) => {
    return (<Stack direction={"column"} spacing={0} sx={{alignItems: "center", justifyContent: "center", px: 2}}>
        <Typography sx={{color: props.tokens.thesis, lineHeight: 1.5, fontSize: '1.1rem'}} variant={"body1"}>
            <b>{props.degree.thesisKind}: </b>
            <i>{props.degree.thesisTitle}</i>
        </Typography>
    </Stack>);
}

interface DegreeSubHeaderProps {
    degree: DegreeInfo;
    variant: 'front' | 'back';
    tokens: CardStyleTokens;
}

const DegreeSubHeader: React.FunctionComponent<DegreeSubHeaderProps> = (props: DegreeSubHeaderProps) => {
    if (props.variant === "front") {
        return (<Stack direction={'column'} spacing={0.25}>
            <Typography gutterBottom variant="h4" component="div"
                        sx={{color: props.tokens.subject, fontSize: '1.75rem'}}>{props.degree.subject}</Typography>
            <Typography variant="h5"
                        sx={{color: props.tokens.institution, fontSize: '1.4rem'}}>
                {props.degree.institution}
            </Typography>
            <Typography variant="h6"
                        sx={{color: props.tokens.meta, fontSize: '1.15rem'}}>
                {props.degree.endDate}, <b>GPA:</b> {props.degree.gpa}.0
            </Typography>
        </Stack>);
    }

    return (<Typography variant="h5"
                        sx={{color: props.tokens.subject, fontSize: '1.4rem'}}>
        {"Selected Coursework"}
    </Typography>);
}

const DegreeDisplaySide: React.FunctionComponent<DegreeDisplaySideProps> = (props: DegreeDisplaySideProps) => {
    const t = styleTokens[ACTIVE_CARD_STYLE];

    const getDegreeText = (): string => {
        if (!props.is_xl) {
            return props.degree.degree;
        }

        if (props.degree.degree === DoctorOfPhilosophy) {
            return DoctorOfPhilosophy + " (PhD)";
        }

        return props.degree.degree;
    }

    const courseList = (
        <List sx={{
            overflow: "auto",
            width: "100%",
            bgcolor: t.listBg,
            maxHeight: '250px',
        }}>
            {props.degree.coursework?.map((course: CourseInfo, index: number) => {
                return (<ListItem key={`course-${course.name}-term-${course.term}-${index}`}>
                    <ListItemAvatar>
                        <Avatar sx={{bgcolor: t.avatarBg, color: t.avatarColor}}>
                            {course.icon ? course.icon : <LibraryBooks/>}
                        </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                        primary={course.name}
                        secondary={`Grade: ${course.grade}, Term: ${course.term}`}
                        primaryTypographyProps={{sx: {color: t.listPrimary, fontSize: '1.05rem'}}}
                        secondaryTypographyProps={{sx: {color: t.listSecondary, fontSize: '0.95rem'}}}
                    />
                </ListItem>);
            })}
        </List>
    );

    return (
        <Card
            sx={{
                height: `${props.height || 550}px`,
                width: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: t.cardBg,
                backgroundImage: t.cardBgImage,
                color: t.title,
            }}
            className={`${styles.education_degree_container_card} ${styles[`education_degree_container_card_${t.scssClass}`] || ''}`}
        >
            <CardActionArea
                onClick={props.handleClick}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    flexGrow: 1,
                    width: "100%",
                    py: 1,
                    borderRadius: 0,
                    '& .MuiCardActionArea-focusHighlight': {borderRadius: 0},
                }}
            >
                <CardMedia sx={{flexShrink: 0, mt: 1, mb: 1.5}}>
                    <div style={{
                        position: 'relative',
                        width: '120px',
                        height: '80px',
                        margin: '0 auto',
                    }}>
                        <Image
                            src={GMU_Logo}
                            fill
                            alt="George Mason University Logo"
                            style={{objectFit: 'contain'}}
                        />
                    </div>
                </CardMedia>
                <CardContent sx={{
                    width: "100%",
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    pt: 1,
                    px: 2,
                    '&:last-child': {pb: 1},
                }}>
                    <Typography gutterBottom variant="h3" component="div" sx={{color: t.title, mb: 0.5, fontSize: '2.5rem'}}>
                        {getDegreeText()}
                    </Typography>
                    <DegreeSubHeader variant={props.variant} degree={props.degree} tokens={t}/>
                    {props.variant === 'front' && props.degree.hasThesis &&
                        <Stack sx={{mt: 'auto', pt: 1.5}}>
                            <ThesisDisplay degree={props.degree} tokens={t}/>
                        </Stack>
                    }
                    {props.variant === 'back' && courseList}
                </CardContent>
            </CardActionArea>
            {props.variant === 'front' &&
                <CardActions sx={{
                    justifyContent: "center",
                    px: 2,
                    pb: 1.5,
                    flexShrink: 0,
                    borderTop: `1px solid ${t.borderTopColor}`,
                }}>
                    {props.degree.thesisFile &&
                        <Button size="large"
                                startIcon={<ArticleIcon fontSize="inherit"/>}
                                sx={{color: t.button, fontWeight: 500, flex: 1, fontSize: '0.95rem', '&:hover': {color: t.buttonHover}}}
                                onClick={(event) => {
                                    event.stopPropagation();
                                    event.preventDefault();
                                    downloadThesis(props.degree.thesisFile!);
                                }}
                                aria-label={"Download Thesis Button"}>
                            Download Thesis
                        </Button>}
                    <Tooltip
                        title={"Click to view selected coursework from this degree."}
                        enterNextDelay={500}
                        enterDelay={400}
                        arrow={true}
                        placement={"bottom"}
                    >
                        <Button size="large"
                                startIcon={<SchoolIcon fontSize="inherit"/>}
                                sx={{color: t.button, fontWeight: 500, flex: 1, fontSize: '0.95rem', '&:hover': {color: t.buttonHover}}}
                                aria-label={"Selected Coursework Button"}
                                onClick={props.handleClick}
                        >
                            Selected Coursework
                        </Button>
                    </Tooltip>
                </CardActions>}
        </Card>);
}

const DegreeDisplay: React.FunctionComponent<DegreeDisplayProps> = (props: DegreeDisplayProps) => {
    const mq_xs = useMediaQuery(theme.breakpoints.only('xs'))
    const mq_md_or_less = useMediaQuery(theme.breakpoints.down('lg'));
    const mq_lg = useMediaQuery(theme.breakpoints.only('lg'));
    const mq_xl = useMediaQuery(theme.breakpoints.only('xl'));

    const {rotationMultiplier} = useSettings();

    // If there's no coursework, then the card will not respond to mouse and will not be clickable.
    if (!props.degree.coursework) {
        return (
            <DegreeDisplaySide variant={'front'} degree={props.degree}
                               handleClick={() => {
                               }}
                               is_xs={mq_xs} is_xl={mq_xl}/>);
    }

    const getRotationFactor = (): number => {
        if (mq_md_or_less) {
            return 4;
        }

        if (mq_lg) {
            return 6;
        }

        return rotationMultiplier;
    }

    return (
        <Tiltable height={props.height || 500} hoverScale={!mq_md_or_less ? 1.0325 : 1}
                  rotationFactor={getRotationFactor()} width={mq_md_or_less ? "90%" : "100%"}>
            <FlippableCard
                height={props.height || 500}
                front={<DegreeDisplaySide variant={'front'}
                                          degree={props.degree}
                                          height={props.height || 500}
                                          is_xs={mq_xs}
                                          is_xl={mq_xl}
                                          handleClick={() => {
                                          }}/>}
                back={<DegreeDisplaySide variant={'back'}
                                         degree={props.degree}
                                         height={props.height || 500}
                                         is_xs={mq_xs}
                                         is_xl={mq_xl}
                                         handleClick={() => {
                                         }}/>}
            />
        </Tiltable>
    )
};

export default DegreeDisplay;