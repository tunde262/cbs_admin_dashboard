import React, { useState, useEffect, Fragment } from 'react';
import PropTypes from 'prop-types';

// Redux
import { connect } from 'react-redux';

// Actions
import { loginWithEmailAndPassword } from '../../actions/authActions';
import { setAlert } from '../../actions/alertActions';

// Components - imported

// Icons -imported

import logo from '../../utils/imgs/ce_logo.png';

// Initial State
const initialState = {
    email: '',
    password: ''
}

const Login = ({
    auth: { 
        isAuthenticated, 
        user 
    }, 
    loginWithEmailAndPassword,
    setAlert,
    history
}) => {
    
    // State for tracking the window width
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    // State for form data
    const [formData, setFormData] = useState(initialState);

    // State to toggle login methods
    const [loginWithPassword, setLoginWithPassword] = useState(true);

    // Get the URL filter and check if there is a "redirect" parameter
    const url_filter = (window.location.href);
    const url = new URL(url_filter);
    const filter = url.searchParams.get("redirect");
    const authMethod = url.searchParams.get("method");

    useEffect(() => {
        
        // Add event listener for window resize
        window.addEventListener('resize', () => handleWindowSizeChange());

        // Cleanup the event listener when the component unmounts
        return () => window.removeEventListener('resize', () => handleWindowSizeChange());
    }, []);

    // Handle the "redirect" parameter in the URL
    useEffect(() => {
        if(filter && filter === 'true') {
            setAlert('Failed: Wrong Email.', 'danger')
        } 

    }, [filter]);

    // Handle the Authentication Method via URL parameter
    useEffect(() => {
        if(authMethod && authMethod === 'password') {
            setLoginWithPassword(true)
        } 

        if(authMethod && authMethod === 'noPassword') {
            setLoginWithPassword(false)
        } 
    }, [authMethod]);

    // Function to handle window size change
    const handleWindowSizeChange = () => {
        setWindowWidth(window.innerWidth);
    };

    // Function to go back in history
    const goBack = (e) => {
        history.goBack();
    }

    // Check if the device is mobile or tablet
    const isMobile = windowWidth <= 769;
    const isTablet = windowWidth <= 1000;

    // Destructure the email value from form data
    const { email, password } = formData;

    // Function to handle input change
    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value});

    // Function to validate email format
    const validateEmail = (input) => {

        var validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
      
        if (input.match(validRegex)) {
      
          return true;
      
        } else {
      
          return false;
      
        }
    }

    const handleEmailSignInLink = e => {
        e.preventDefault();
        
        if(email === '') {
            setAlert('Email is required.', 'danger');
        } else if (!validateEmail(email)) {
            setAlert('Invalid email address!', 'danger');
        } else {

            // Redirect to login link page with the provided data
            window.location.href = `/login/sent?email=${email}`;
        }
    }

    // Function to handle Password form submission
    const onSubmit = async e => {
        e.preventDefault();
        
        if(email === '') {
            setAlert('Email is required.', 'danger');
        } else if (!validateEmail(email)) {
            setAlert('Invalid email address!', 'danger');
        } else if (password === '') {
            setAlert('Password is required.', 'danger');
        } else {

            // Login action
            console.log('START REGISTER');
            handleLogin(e);
            
        }
    }

    // Redirect if the user is already logged in
    if(user) {
        window.location.href = "/";
        // history.push("/home");
    }

    const handleLogin = (e) => {
        e.preventDefault();

        // Authenticate the user
        loginWithEmailAndPassword(email, password);
    };

    return (
        // <ModalPage>
        //     {/* <Alert /> */}
        //     <div style={{margin: '15px 10px'}} onClick={goBack} className="form__backBtn">
        //         <ArrowBackIcon />
        //     </div>
        //     <Logo />
        //     <div>
        //         <h2>Log in with your email</h2>
        //         <p>Enter your email to continue</p>
        //     </div>
        //     <div className="modal__inputs">
        //         <input
        //             type="text"
        //             placeholder="Email"
        //             className="input"
        //             name="email"
        //             value={email}
        //             onChange={e => onChange(e)}
        //         />
        //         {/* <input
        //             type="password"
        //             placeholder="Password"
        //             className="input"
        //             name="password"
        //             value={password}
        //             onChange={e => onChange(e)}
        //         /> */}
        //     </div>
        //     <div>
        //         <Button 
        //             variant="outlined" 
        //             className="sidebar__tweet" 
        //             fullWidth
        //             onClick={onSubmit}
        //         >
        //             Continue
        //         </Button>
        //     </div>
        //     <div className="auth__footer">
        //         <a href={`/register`}>Don't have one?</a>
        //         <a href={`/register`}>Create an account</a>
        //     </div>
        // </ModalPage>
        <div className='register_container login'>
            <div className='register_content_container login'>
                <div className='register_content'>
                    <div style={{boxSizing:'border-box', textAlign:'center'}}>
                        
                        {/* Logo */}
                        <div onClick={() => window.location = '/'} className='register_logo'>
                            <img src={logo} />
                        </div>

                        {/* Title */}
                        <div className='register_title login'>
                            Log in
                        </div>

                        {/* Header Description */}
                        <div className='register_title secondary login'>
                            Log in or <a style={{color: 'rgb(27, 149, 224)', textDecoration: 'none'}} href='/register'>create a personal account</a> to continue
                        </div>
                    </div>

                    <div className='register_form login'>

                        {!loginWithPassword ? (
                            
                            /* Input fields */
                            (<div className='register_form_inputs'>
                                {/* Input & Label */}
                                <div className='register_input_container login'>
                                    <label for="email" className='register_input_label login'>
                                    Your school email address
                                    </label>
                                    <input 
                                        // className='register_input_element login' 
                                        type="text"
                                        placeholder="e.g., yourname@ou.edu"
                                        className="input"
                                        name="email"
                                        value={email}
                                        // maxlength="30"
                                        onChange={e => onChange(e)}
                                    />
                                </div>
                            </div>)
                        ) : (
                            
                            /* Input fields */
                            (<div className='register_form_inputs'>
                                {/* Input & Label */}
                                <div className='register_input_container login'>
                                    <label for="email" className='register_input_label login'>
                                    Your school email address
                                    </label>
                                    <input 
                                        // className='register_input_element login' 
                                        type="text"
                                        placeholder="e.g., yourname@ou.edu"
                                        className="input"
                                        name="email"
                                        value={email}
                                        // maxlength="30"
                                        onChange={e => onChange(e)}
                                    />
                                </div>
                                {/* Password*/}
                                <div className='register_input_container login'>
                                    <label for="password" className='register_input_label login'>
                                    Password
                                    </label>
                                    <input 
                                        // className='register_input_element login' 
                                        type="password"
                                        placeholder="Enter your password"
                                        className="input"
                                        name="password"
                                        value={password}
                                        maxlength="30"
                                        onChange={e => onChange(e)}
                                    />
                                </div>
                            </div>)
                        )}
            
                    </div>

                    {!loginWithPassword ? (
                        
                        /* Form Actions */
                        (<div className='register_btns'>
                            <button 
                                onClick={handleEmailSignInLink} 
                                style={{width: '100%'}}
                                className={`register_btn login active`}
                            >
                                Continue with email
                            </button>
                        </div>)
                    ) : (
                        /* Form Actions */
                        (<div className='register_btns' style={{display: 'flex', alignItems:'center', flexDirection:'column'}}>
                            <button 
                                onClick={onSubmit} 
                                style={{width: '100%'}}
                                className={`register_btn login active`}
                            >
                                Log in
                            </button>
                            <a 
                                href="/forgotpassword"
                                className={`register_btn ghost login`}
                                style={{width: '100%', textDecoration:'none', margin:'0', color:'#333', border:'1px solid #e6ecf0'}}
                            >
                                Forgot Password
                            </a>
                        </div>)
                    )}
                    
                    {!loginWithPassword ? (
                        /* Form footer - small text */
                        (<div className='register_redirect'>
                            <div>
                            Having issues?
                            </div>
                            <div>
                                <a href="/login?method=password" style={{color:'#3385ff', fontWeight:'bold', cursor: 'pointer'}}>
                                Log in with a password instead
                                </a>
                            </div>
                        </div>)
                    ) : (
                        /* Form footer - small text */
                        (<div className='register_redirect'>
                            <div>
                            Having issues?
                            </div>
                            <div>
                                <a href="/login?method=noPassword" style={{color:'#3385ff', fontWeight:'bold', cursor: 'pointer'}}>
                                Continue without password
                                </a>
                            </div>
                        </div>)
                    )}
                    
                </div>
            </div>
            {/* Page footer - fixed to bottom of screen */}
            <div className='register_footer'>
                <hr style={{height:'1px', background:'rgb(232, 233, 235)'}} />
                <div className='register_footer_nav'>
                    <a href='/settings/terms'>
                    Read our privacy policy
                    </a>
                    <a href='/settings/help'>
                    Contact support
                    </a>
                </div>
            </div>
        </div>
    );
}

// Prop types for the Login component
Login.propTypes = {
    auth: PropTypes.object.isRequired,
    setAlert: PropTypes.func.isRequired,
    loginWithEmailAndPassword: PropTypes.func.isRequired
}

const mapStateToProps = state => ({

    // Mapping the states from the Redux store to the below props
    auth: state.auth
});

export default connect(mapStateToProps, { 

    // Connecting actions from redux to the component
    loginWithEmailAndPassword,
    setAlert 
})(Login);
