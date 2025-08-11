import {AiFillStar} from "react-icons/ai"
import {IoLocationSharp} from "react-icons/io5"
import {BsFillBriefcaseFill} from "react-icons/bs"
import {SimilarJobCardList, LogoTitleCard,Img, TitleRatingCard,TitleHeading, RatingCard, SmartIcon, Rating,DescriptionHeading,JobDescription,LocationFreelanceCard,IconCard,Icon,Location,EmploymentType} from "./StyledComponents"

const SimilarJobCard=(props)=>{
    const {jobDetails}=props
    const {companyLogoUrl,employmentType, jobDescription,location, rating,title}=jobDetails

    return(
            <SimilarJobCardList>
                <LogoTitleCard>
                    <Img alt="similar job company logo" src={companyLogoUrl}/>
                    <TitleRatingCard>
                        <TitleHeading>{title}</TitleHeading>
                        <RatingCard>
                            <SmartIcon><AiFillStar/></SmartIcon>
                            <Rating>{rating}</Rating>
                        </RatingCard>
                    </TitleRatingCard>
                </LogoTitleCard>
                <DescriptionHeading>Description</DescriptionHeading>
                <JobDescription>{jobDescription}</JobDescription> 
                <LocationFreelanceCard>
                    <IconCard>
                       <Icon><IoLocationSharp/></Icon>
                       <Location>{location}</Location>
                    </IconCard>
                    <IconCard>
                        <Icon><BsFillBriefcaseFill/></Icon>
                        <EmploymentType>{employmentType}</EmploymentType>
                    </IconCard>
                </LocationFreelanceCard>
            </SimilarJobCardList>

    )
}
export default SimilarJobCard