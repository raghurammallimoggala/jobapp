import {Link} from "react-router-dom";
import{AiFillStar} from "react-icons/ai"
import {IoLocationSharp} from "react-icons/io5"
import {BsFillBriefcaseFill} from "react-icons/bs"
import {JobCardList,LogoTitleCard,Img,TitleRatingCard,TitleHeading,RatingCard,Rating, SmartIcon, Icon, LocationFreelanceCard,IconCard,Location,EmploymentType,Package,DescriptionHeading,JobDescription, Separator} from "./StyledComponents";

const JobCard=(props)=>{
    const{jobsDetails}=props
    const {companyLogoUrl,employmentType,jobDescription,id,location,packagePerAnnum,rating,title}=jobsDetails
   return (
    <JobCardList>
        <Link to={`/jobs/${id}`}>
        <LogoTitleCard>
            <Img alt="company logo" src={companyLogoUrl}/>
            <TitleRatingCard>
                <TitleHeading>{title}</TitleHeading>
                <RatingCard>
                    <SmartIcon><AiFillStar/></SmartIcon>
                    <Rating>{rating}</Rating>
                </RatingCard>
            </TitleRatingCard>
        </LogoTitleCard>
        <LocationFreelanceCard>
            <IconCard>
                <Icon><IoLocationSharp/></Icon>
                <Location>{location}</Location>
            </IconCard>
            <IconCard>
                <Icon><BsFillBriefcaseFill/></Icon>
                <EmploymentType>{employmentType}</EmploymentType>
            </IconCard>
            <Package>{packagePerAnnum}</Package>
        </LocationFreelanceCard>
        <Separator/>
        <DescriptionHeading>Description</DescriptionHeading>
        <JobDescription>{jobDescription}</JobDescription>
        </Link>
    </JobCardList>

)}
export default JobCard 