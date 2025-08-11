import {Component} from "react"
import Cookies from "js-cookie"
import {Navigate} from "react-router-dom"
import {LoginContainer, Form, Img, Button, ErrorMsg, Input,Label,Container} from "./StyledComponents";

class Login extends Component{
    state={
        username:"",
        password:"",
        errorMsg:"",
        showSubmitError:false,
    }

    onSubmitSuccess=jwtToken=>{
        Cookies.set("jwt_token", jwtToken, {expires:30})
        Navigate("/") 

    }

    onSubmitFailure=errorMsg=>{
        this.setState({showSubmitError:true, errorMsg})
    }

    onSubmitFrom=async(event)=>{
        event.preventDefault() 
        const {username, password}=this.state
        const userDetails={username, password}
        const apiUrl="https://apis.ccbp.in/login"
        const options={
            method:"POST",
            body:JSON.stringify(userDetails)
        }
        const response= await fetch(apiUrl, options)
        const data=await response.json()
        if(response.ok === true){
            this.onSubmitSuccess(data.jwt_token)
        }else{
            this.onSubmitFailure(data.error_msg)
        }

    }

    onChangeUsername=event=>{
        this.setState({username:event.target.value})
    }

    onChangePassword=event=>{
        this.setState({password:event.target.value})
    }
    renderUsernameField(){
        const {username}=this.state
        return(
            <Container>
                <Label htmlFor="username">Username</Label>
                <Input 
                type="text" 
                value={username} 
                id="username"
                placeholder="USERNAME" 
                onChange={this.onChangeUsername}/>
            </Container>
        )
    }

    renderPasswordField(){
        const {password}=this.state
        return(
            <Container>
                <Label htmlFor="password">Password</Label>
                <Input 
                type="password" 
                value={password}
                id="password" 
                placeholder="PASSWORD" 
                onChange={this.onChangePassword}/>
            </Container>
        )
    }
    render(){
        const{showSubmitError, errorMsg}=this.state
        const jwtToken=Cookies.get("jwt_token")
        if(jwtToken !== undefined){
            return <Navigate to ="/"/>
        }
        return(
            <LoginContainer>
                <Form onSubmit={this.onSubmitFrom}>
                    <Img alt="website logo" src="https://assets.ccbp.in/frontend/react-js/logo-img.png"/>
                {this.renderUsernameField()}
                {this.renderPasswordField()}
                <Button type="submit">Login</Button>
                {showSubmitError && <ErrorMsg>*{errorMsg}</ErrorMsg>}
                </Form>
            </LoginContainer>
        )
    }
}
export default Login 