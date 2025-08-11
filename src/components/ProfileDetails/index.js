import {ThreeDots} from "react-loader-spinner"
import {ProfileDetaileContainer, ProfileContainer,Img,ProfileHeading,ProfileDescription, ProfileFailureContainer,Button,LoaderContainer} from "./StyledComponents";

const apiStatusContants={
    initial:"INITIAL",
    success:"SUCCESS",
    failure:"FAILURE",
    inProgress:"INPROGRESS"

}
const ProfileDetails =(props)=>{
    const renderProfileDetails=()=>{
    const {profileDetails}=props
    const {name,profileImageUrl,shortBio}=profileDetails
    return(
            <ProfileDetaileContainer>
                <ProfileContainer>
                <Img alt="profile" src={profileImageUrl}/>
                </ProfileContainer>
                <ProfileHeading>{name}</ProfileHeading>
                <ProfileDescription>{shortBio}</ProfileDescription>
            </ProfileDetaileContainer>
            
    )
}

const renderFailure=()=>{
    const{getProfileDetails}=props
    return(
        <ProfileFailureContainer>
            <Button type="button" onClick={getProfileDetails}>Retry</Button>
        </ProfileFailureContainer>
    )
}

const renderLoader=()=>(
    <LoaderContainer>
        <ThreeDots color="#ffffff" height="50" width="50"/>
    </LoaderContainer>

    )


const {profileApiStatus}=props 
switch(profileApiStatus){
    case apiStatusContants.inProgress:
        return renderLoader()
    case apiStatusContants.success:
        return renderProfileDetails()
    case apiStatusContants.failure:
        return renderFailure()
        default:
            return null
}


}
export default ProfileDetails