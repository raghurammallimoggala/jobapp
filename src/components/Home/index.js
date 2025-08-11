import {Link} from "react-router-dom";
import Header from "../Header";
import {HomeContainer, HomePage, HomePageContainer, HomeHeading, HomeDescription,Button} from "./StyledComponents"

const Home =()=>(
        <HomeContainer>
         <Header/>
           <HomePage>
              <HomePageContainer>
                <HomeHeading>Find The Job That Fits Your Life </HomeHeading>
                <HomeDescription>Millions of people are searching for jobs, salary information, company reviews. Find the job that fits your abilities and potential.</HomeDescription>
                <Link to="/jobs">
                <Button type="button">Find Jobs</Button>
                </Link>
              </HomePageContainer>
           </HomePage>
        </HomeContainer>
)
export default Home 