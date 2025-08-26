import React, { Component } from 'react';

class AuthStatus extends Component {
    state = { isLoggedIn: false };

    handleLogin = () => {
        this.setState((prevState) => ({
            isLoggedIn: !prevState.isLoggedIn
        }));
    };

    render() {
        return (
            <center>
            <div>
                {this.state.isLoggedIn ? (
                    <div>
                        <h3>Welcome, User!</h3>
                        <button onClick={this.handleLogin} color='green'>Logout</button>
                    </div>
                ) : (
                    <button onClick={this.handleLogin} color='green' >Login</button>
                )}
            </div>
            </center>
        );
    }
}

export default AuthStatus;
