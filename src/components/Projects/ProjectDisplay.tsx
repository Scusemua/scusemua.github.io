import styles from "@src/styles/components/Projects.module.scss";
import React, {ReactElement, Suspense} from "react";
import Link from "next/link";
import {styled} from '@mui/material/styles';

import {
    Accordion,
    AccordionActions,
    AccordionDetails,
    AccordionSummary,
    Button,
    Card,
    CardActionArea,
    CardActions,
    CardContent,
    CardHeader,
    CardMedia,
    Chip,
    ListItemIcon, ListItemText, Menu, MenuItem,
    Stack,
    Tooltip, useMediaQuery
} from "@mui/material";

import Typography from '@mui/material/Typography';
import {PresentationSlides, Project, QuestionAndAnswer} from "@data/ProjectsData";
import IconButton from "@mui/material/IconButton";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArticleIcon from '@mui/icons-material/Article';
import WebIcon from '@mui/icons-material/Web';
import BedtimeIcon from '@mui/icons-material/Bedtime';
import TerminalIcon from '@mui/icons-material/Terminal';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Image from "next/image";
import {OpenInNew, WebStories} from "@mui/icons-material";

import {highlightAll} from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/plugins/line-numbers/prism-line-numbers.js'
import 'prismjs/plugins/line-numbers/prism-line-numbers.css'
import Tiltable from "@src/components/Effects/Tiltable";
import theme from "@src/app/theme";
import {useSettings} from "@src/components/Context/SettingsContext";

import YouTubeIcon from "@mui/icons-material/YouTube";

export type ProjectCardStyle = 'white' | 'dark-glass';

interface StatusChipTokens {
    bg: string;
    color: string;
    borderColor: string;
    iconColor: string;
}

interface ProjectStyleTokens {
    cardBg: string;
    cardBgImage: string;
    actionBarBg: string;
    actionBarBorder: string;
    iconColor: string;
    chipColor: string;
    chipBorderColor: string;
    titleColor: string;
    descriptionColor: string;
    statusChipVariant: 'filled' | 'outlined';
    statusOngoing: StatusChipTokens;
    statusInactive: StatusChipTokens;
    expandButtonColor: string;
    faqTitleColor: string;
    mediaBg: string;
    scssClass: string;
}

export const projectStyleTokens: Record<ProjectCardStyle, ProjectStyleTokens> = {
    'white': {
        cardBg: '#ffffff',
        cardBgImage: 'unset',
        actionBarBg: '#ffffff',
        actionBarBorder: '1px solid rgba(0,0,0,0.06)',
        iconColor: '#565656',
        chipColor: '#565656',
        chipBorderColor: 'rgba(0,0,0,0.23)',
        titleColor: 'text.primary',
        descriptionColor: 'text.primary',
        statusChipVariant: 'filled',
        statusOngoing: {
            bg: '#e3f2fd',
            color: '#0d47a1',
            borderColor: 'transparent',
            iconColor: '#1976d2',
        },
        statusInactive: {
            bg: '#f5f5f5',
            color: '#616161',
            borderColor: 'transparent',
            iconColor: '#757575',
        },
        expandButtonColor: '#565656',
        faqTitleColor: 'text.primary',
        mediaBg: '#1C192E',
        scssClass: 'white',
    },
    'dark-glass': {
        cardBg: 'transparent',
        cardBgImage: 'none',
        actionBarBg: 'rgba(12, 8, 32, 0.4)',
        actionBarBorder: '1px solid rgba(255,255,255,0.06)',
        iconColor: 'rgba(255,255,255,0.85)',
        chipColor: 'rgba(255,255,255,0.8)',
        chipBorderColor: 'rgba(255,255,255,0.2)',
        titleColor: '#EFF6EE',
        descriptionColor: 'rgba(255,255,255,0.85)',
        statusChipVariant: 'outlined',
        statusOngoing: {
            bg: 'rgba(33, 150, 243, 0.15)',
            color: '#90caf9',
            borderColor: 'rgba(144, 202, 249, 0.4)',
            iconColor: '#90caf9',
        },
        statusInactive: {
            bg: 'rgba(255, 255, 255, 0.08)',
            color: 'rgba(255, 255, 255, 0.7)',
            borderColor: 'rgba(255, 255, 255, 0.2)',
            iconColor: 'rgba(255, 255, 255, 0.5)',
        },
        expandButtonColor: 'rgba(255,255,255,0.8)',
        faqTitleColor: '#EFF6EE',
        mediaBg: 'rgba(28, 25, 46, 0.6)',
        scssClass: 'dark_glass',
    },
};

function isString(value: any): boolean {
    return typeof value === "string" || value instanceof String;
}

function getIconSize(is_xs: boolean): 'small' | 'medium' | 'large' {
    if (is_xs) {
        return "medium";
    }

    return "large";
}

interface DescriptionProps {
    project: Project;
    is_xs: boolean;
    expanded: boolean;
    onClickCard: () => void;
    textColor?: string;
}

const CustomCardActions = styled(CardActions)(({theme}) => ({
    flexWrap: 'wrap',
    gap: theme.spacing(0.75),
    rowGap: theme.spacing(0.75),
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(1, 1.5),
}));

const ProjectDescription: React.FunctionComponent<DescriptionProps> = (props: DescriptionProps) => {
    let descriptions: string[];

    if (isString(props.project.description)) {
        descriptions = [props.project.description as string];
    } else {
        descriptions = props.project.description as string[];
    }

    return <Typography
        onClick={() => props.onClickCard()}
        variant="body1"
        component={"div"}
        className={styles.project_description}
        style={{
            paddingLeft: "0.75rem",
            paddingRight: "0.75rem",
            fontSize: props.is_xs ? "0.9rem" : "",
            marginBottom: props.project.architectureDiagram ? "0.75rem" : "0",
            color: props.textColor,
        }}
    >
        {descriptions.map((line: string, idx: number) => {
            if (idx > 0) {
                return (<div key={`project-${props.project.name}-desc-line-${idx}`}><br/>{line}</div>);
            }

            return <div key={`project-${props.project.name}-desc-line-${idx}`}>{line}</div>;
        })}
    </Typography>
}

interface SlideOrPaperIconProps {
    is_xs?: boolean;
    idx: number;
    href: string;
    variant: "Paper" | "Slides";
    venue: string;
    iconColor?: string;
}

const SlideOrPaperIcon: React.FunctionComponent<SlideOrPaperIconProps> = (props: SlideOrPaperIconProps) => {
    const tooltipTitle = props.variant === "Paper" ? "View Paper on arXiv" : "View Presentation Slides";
    const color = props.iconColor || theme.palette.darkProjectActionIconColor.main;

    return (<Tooltip title={tooltipTitle} arrow key={`paper-icon-${props.idx}`}>
        <Chip variant={"outlined"} label={props.venue} component="a" href={props.href} clickable
              size={props.is_xs ? "small" : "medium"}
              style={{color}}
              icon={props.variant === "Paper" ?
                  <ArticleIcon style={{color}}/> :
                  <WebStories style={{color}}/>}/>
    </Tooltip>);
}

interface SlideAndPaperLinksProps {
    project: Project;
    is_xs: boolean;
    iconColor?: string;
}

const SlideAndPaperLinksMenu: React.FunctionComponent<SlideAndPaperLinksProps> = (props: SlideAndPaperLinksProps) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const menuId = `slides-papers-menu-${props.project.name.replace(/\s+/g, '-').toLowerCase()}`;

    return <div>
        <Chip
            id={menuId}
            aria-controls={open ? `${menuId}-list` : undefined}
            aria-haspopup="true"
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
            label={"Slides & Papers"}
            variant={"outlined"}
            clickable
        />
        <Menu id={`${menuId}-list`}
              open={open}
              onClose={handleClose}
              anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
              }}
              transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
              }}>
            {props.project.arxiv_links.map((arxiv_url: string, idx: number) => {
                let venue: string;
                if (props.project.arxiv_links.length === 1) {
                    venue = props.project.venue as string;
                } else {
                    venue = (props.project.venue as string[])[idx];
                }

                return (<MenuItem key={`paper-menu-link-${idx}`} component="a" href={arxiv_url}>
                    <ListItemIcon>
                        <ArticleIcon/>
                    </ListItemIcon>
                    <ListItemText>{venue}</ListItemText>
                </MenuItem>);
            })}
        </Menu>
    </div>
}

interface PaperPresentationIconProps {
    project: Project;
    is_xs: boolean;
    iconColor?: string;
}

const PaperPresentationIcon: React.FunctionComponent<PaperPresentationIconProps> = (props: PaperPresentationIconProps) => {
    const color = props.iconColor || theme.palette.darkProjectActionIconColor.main;

    return (<Chip variant={"outlined"} icon={<YouTubeIcon style={{color}}/>}
                  label={props.project.presentation_venue} component="a"
                  size={props.is_xs ? "small" : "medium"}
                  style={{color}}
                  href={props.project.presentation_url} clickable/>);
}

const SlideAndPaperLinks: React.FunctionComponent<SlideAndPaperLinksProps> = (props: SlideAndPaperLinksProps) => {
    const chipCount = props.project.arxiv_links.length
        + (props.project.presentation_slides?.length || 0)
        + (props.project.presentation_url ? 1 : 0);

    return <Stack
        className={styles.paper_and_slide_links}
        direction="row"
        spacing={0.75}
        justifyContent={"center"}
        alignItems={"center"}
        useFlexGap
        sx={props.is_xs && chipCount > 2 ? {
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4px',
            '& .MuiChip-root': { width: '100%', justifyContent: 'flex-start' },
        } : {
            flexWrap: "wrap",
            rowGap: "0.5rem",
        }}
    >
        {props.project.presentation_url && props.project.presentation_url !== "" &&
            <Tooltip key={`presentation-icon-${props.project.name}`}
                     title={`Paper Presentation (${props.project.presentation_venue})`} arrow>
                <PaperPresentationIcon is_xs={props.is_xs}
                                       project={props.project}
                                       iconColor={props.iconColor}/>
            </Tooltip>}
        {props.project.arxiv_links.map((arxiv_url: string, idx: number) => {
            let venue: string;
            if (props.project.arxiv_links.length === 1) {
                venue = props.project.venue as string;
            } else {
                venue = (props.project.venue as string[])[idx];
            }

            return (<SlideOrPaperIcon key={`paper-icon-${idx}-${props.project.name}`} idx={idx} is_xs={props.is_xs}
                                      href={arxiv_url}
                                      variant={"Paper"}
                                      venue={venue}
                                      iconColor={props.iconColor}/>);
        })}
        {props.project.presentation_slides?.map((slides: PresentationSlides, idx: number) => {
            return (<SlideOrPaperIcon key={`slides-icon-${idx}-${props.project.name}`} idx={idx} is_xs={props.is_xs}
                                      href={slides.path}
                                      variant={"Slides"}
                                      venue={slides.venue}
                                      iconColor={props.iconColor}/>);
        })}
    </Stack>
}

interface ProjectProps {
    project: Project;
    expanded: boolean;
    toggleExpansion: (name: string, expanded: boolean) => void;
    is_xs: boolean;
    is_xl: boolean;
    projectCardStyle?: ProjectCardStyle;
}

const ProjectDisplay: React.FunctionComponent<ProjectProps> = (props: ProjectProps) => {
    const mq_md_or_less = useMediaQuery(theme.breakpoints.down('lg'));
    const mq_lg = useMediaQuery(theme.breakpoints.only('lg'));

    const {rotationMultiplier} = useSettings();
    const t = projectStyleTokens[props.projectCardStyle || 'white'];

    React.useEffect(() => {
        highlightAll();
    }, []);

    const statusTokens = props.project.status === 'ongoing' ? t.statusOngoing : t.statusInactive;

    const getStatusIcon = (): ReactElement => {
        if (props.project.status === 'ongoing') {
            return <TerminalIcon sx={{color: `${statusTokens.iconColor} !important`}}/>
        } else {
            return <BedtimeIcon sx={{color: `${statusTokens.iconColor} !important`}}/>
        }
    }

    const keywords = (
        <div className={styles.project_keywords} onClick={() => onClickCard()}>
            {props.project.keywords.map((keyword: string) => (
                <Chip key={`project-${props.project.name}-keyword-${keyword}`} className={styles.project_keyword}
                      label={keyword} size={'small'}
                      sx={{color: t.chipColor, borderColor: t.chipBorderColor}}/>
            ))}
            {props.project.builtWith?.map((keyword: string) => (
                <Chip key={`project-${props.project.name}-keyword-${keyword}`} className={styles.project_keyword}
                      label={keyword} size={'small'} variant={'outlined'}
                      sx={{color: t.chipColor, borderColor: t.chipBorderColor}}/>
            ))}
        </div>
    );

    const cardHeader = (
        <CardHeader
            onClick={() => onClickCard()}
            title={
                <Stack direction={{xs: "row", sm: "row"}}
                       className={styles.project_section_card_header}
                       spacing={1}
                >
                    <Typography gutterBottom sx={{typography: {xs: 'h5', sm: 'h5', md: "h4", lg: "h4", xl: "h4"}, color: t.titleColor}}
                                component="div">{props.project.name}</Typography>
                    <Chip label={props.project.status} icon={getStatusIcon()}
                          variant={t.statusChipVariant}
                          sx={{
                              bgcolor: statusTokens.bg,
                              color: statusTokens.color,
                              borderColor: statusTokens.borderColor,
                              '& .MuiChip-icon': { color: statusTokens.iconColor },
                          }}/>
                </Stack>}
        />
    );

    const ArchDiagramComponent = props.project.architectureDiagram;

    const architectureDiagram = (<div style={{
        justifyContent: "center",
        textAlign: "center",
        marginBottom: props.is_xs ? "1rem" : "0.5rem",
        width: "100%",
    }}>
        <Stack spacing={props.is_xs ? 2 : 1} direction={'column'}>
            {props.project.architectureDiagramIsInteractive &&
                <Typography align={'center'} variant="caption" gutterBottom>
                    {"The diagram shown below is interactive! Click each component to learn more about it."}
                </Typography>}
            <div style={{
                width: "100%",
            }}>
                {ArchDiagramComponent && (
                    <Suspense fallback={<div style={{textAlign: "center", padding: "2rem"}}>Loading diagram...</div>}>
                        <ArchDiagramComponent />
                    </Suspense>
                )}
            </div>
        </Stack>
    </div>);

    /**
     * Always expand the card if it isn't already expanded.
     */
    const onClickCardActionArea = () => {
        if (!props.expanded) {
            props.toggleExpansion(props.project.name, true);
        }
    }

    const onClickCard = () => {
        props.toggleExpansion(props.project.name, !props.expanded);
    }

    const useMenuForPapersAndSlides = (): boolean => {
        if (!props.is_xs) {
            return false;
        }

        return (props.project.arxiv_links.length + (props.project.presentation_slides?.length || 0) > 3);
    }

    const cardActions = (
        <CustomCardActions
            disableSpacing={true}
            sx={{
                background: t.actionBarBg,
                borderTop: t.actionBarBorder,
            }}
        >
            {props.project.repo_url !== "" && <Tooltip title={"GitHub"} arrow>
                <IconButton aria-label={"GitHub Repo"} size={getIconSize(props.is_xs)} component={Link}
                            href={props.project.repo_url}
                            color={"default"}>
                    <GitHubIcon fontSize="inherit" htmlColor={t.iconColor}/>
                </IconButton>
            </Tooltip>}
            {!props.is_xs && props.project.project_website_url !== "" && <Tooltip title={`Project Website`} arrow>
                <IconButton size={getIconSize(props.is_xs)}
                            aria-label={"Project Website Button"}
                            component={Link}
                            href={props.project.project_website_url}>
                    <WebIcon fontSize="inherit" htmlColor={t.iconColor}/>
                </IconButton>
            </Tooltip>}
            {useMenuForPapersAndSlides() ? <SlideAndPaperLinksMenu project={props.project} is_xs={props.is_xs}/> :
                <SlideAndPaperLinks project={props.project} is_xs={props.is_xs}
                                    iconColor={t.iconColor}/>}
            <Button
                size={getIconSize(props.is_xs)}
                style={{
                    marginLeft: "auto",
                    color: t.expandButtonColor,
                }}
                endIcon={<ExpandMoreIcon fontSize="inherit"
                                         htmlColor={t.expandButtonColor}
                                         style={{transform: (props.expanded ? "rotate(180deg)" : "")}}/>}
                onClick={() => onClickCard()} aria-label={"Expand Project Card Button"}>
                {props.expanded ? "Less" : "More"}
            </Button>
        </CustomCardActions>
    );

    const getAnswer = (questionAndAnswer: QuestionAndAnswer): React.JSX.Element => {
        if (isString(questionAndAnswer.answer)) {
            return (<Typography component="span">{questionAndAnswer.answer}</Typography>)
        }

        return questionAndAnswer.answer as React.JSX.Element;
    }

    const questionsAndAnswers = (
        <div className={styles.project_faq}>
            <Stack direction={"column"}>
                <Typography align={'left'} variant={'h5'} sx={{paddingBottom: "1rem", color: t.faqTitleColor}}><b>Frequently Asked Questions</b></Typography>
                <div>
                    {props.project.questionsAndAnswers?.map((questionAndAnswer: QuestionAndAnswer, index: number) => (
                        <Accordion key={`project-${props.project.name}-faq-${index}`} onChange={() => highlightAll()}>
                            <AccordionSummary expandIcon={<ExpandMoreIcon/>}
                                              aria-controls={`Project ${props.project.name} FAQ Question #${index}`}
                                              id={`project-${props.project.name}-faq-${index}`}>
                                <Typography align={'left'} component="span"
                                            variant={'h6'}>{questionAndAnswer.question}</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                {getAnswer(questionAndAnswer)}
                            </AccordionDetails>
                            {questionAndAnswer.read_more_url && <AccordionActions>
                                <Button style={{color: t.expandButtonColor}} endIcon={<OpenInNew
                                    htmlColor={t.iconColor}/>}
                                        href={questionAndAnswer.read_more_url}
                                        component={Link}>
                                    Learn More
                                </Button>
                            </AccordionActions>}
                        </Accordion>
                    ))}
                </div>
            </Stack>
        </div>
    );

    const getExpandedMaxHeight = (): string => {
        let height: number = 20;

        if (props.project.questionsAndAnswers && props.project.questionsAndAnswers.length > 0) {
            height += 7;
        }

        if (props.project.architectureDiagram) {
            height += 7;
        }

        return `${height}rem`;
    }

    const getRotationFactor = (): number => {
        if (mq_md_or_less) {
            return 3;
        }

        if (mq_lg) {
            return 4;
        }

        return rotationMultiplier;
    }

    return (
        <Tiltable height={'auto'} hoverScale={1} rotationFactor={getRotationFactor()}>
            <Card
                sx={{
                    width: props.is_xs ? "95%" : "100%",
                    bgcolor: t.cardBg,
                    backgroundImage: t.cardBgImage,
                    margin: props.is_xs ? "0 auto" : undefined,
                }}
                className={`${styles.project_section_card} ${styles[`project_section_card_${t.scssClass}`] || ''}`}
            >
                <CardActionArea onClick={() => onClickCardActionArea()} sx={{
                    width: "100%",
                }}>
                    <CardMedia className={styles.project_media_background} onClick={() => onClickCard()}
                              sx={{background: t.mediaBg}}>
                        <div style={{
                            position: 'relative',
                            margin: "0 auto",
                            height: '150px',
                            zIndex: 5,
                        }}>
                            <Image
                                src={props.project.image}
                                fill
                                alt="Project Logo"
                                style={{objectFit: 'contain'}}
                            />
                        </div>
                    </CardMedia>
                    {cardHeader}
                    <CardContent
                        style={{
                            minHeight: props.expanded ? undefined : "6rem",
                            maxHeight: (props.expanded ? getExpandedMaxHeight() : "6rem"),
                            transition: "max-height 0.3s ease-in-out",
                            scrollbarGutter: "stable",
                            overflow: props.expanded ? "auto" : "hidden",
                        }}
                    >
                        <ProjectDescription project={props.project} is_xs={props.is_xs}
                                            onClickCard={onClickCard} expanded={props.expanded}
                                            textColor={t.descriptionColor}/>
                        <Stack direction={"column"}
                               spacing={2}
                               justifyContent={"center"}
                               alignItems={"center"}
                               alignContent={"center"}>
                            {props.project.architectureDiagram && architectureDiagram}
                            {props.project.questionsAndAnswers && questionsAndAnswers}
                            {props.expanded && props.project.project_website_url !== "" &&
                                <Button
                                    variant="outlined"
                                    component={Link}
                                    href={props.project.project_website_url}
                                    endIcon={<OpenInNew/>}
                                    onClick={(e: React.MouseEvent) => e.stopPropagation()}
                                    sx={{
                                        border: 'none',
                                        position: 'relative',
                                        color: t.expandButtonColor,
                                        textTransform: 'none',
                                        fontWeight: 500,
                                        px: 3,
                                        py: 0.75,
                                        borderRadius: '8px',
                                        background: 'transparent',
                                        '&::before': {
                                            content: '""',
                                            position: 'absolute',
                                            inset: 0,
                                            borderRadius: 'inherit',
                                            padding: '1.5px',
                                            background: 'linear-gradient(135deg, #e8508a, #d4a24e, #e8508a)',
                                            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                                            WebkitMaskComposite: 'xor',
                                            maskComposite: 'exclude',
                                        },
                                        '&:hover': {
                                            background: 'rgba(228, 120, 120, 0.08)',
                                            border: 'none',
                                        },
                                    }}
                                >
                                    Read More
                                </Button>}
                            {keywords}
                        </Stack>
                    </CardContent>
                </CardActionArea>
                {cardActions}
            </Card>
        </Tiltable>
    );
};
export default ProjectDisplay;