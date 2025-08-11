import {NotFoundContainer,Img,NotFoundHeading, NotFoundDescription} from "./StyledComponents"

const NotFound =()=>(
        <NotFoundContainer>
                <Img alt="not found" src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"/>
                <NotFoundHeading>Page Not Found</NotFoundHeading>
                <NotFoundDescription>We are sorry, the page you requested could not be found.</NotFoundDescription>

        </NotFoundContainer>
)
export default NotFound