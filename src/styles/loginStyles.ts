import styled from 'styled-components';

export const Header = styled.div`
  position: absolute;
  top: 0;
  width: 100%;
  height: 64px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 20px;
`;

export const Logo = styled.img`
  position: absolute;
  left: 20px;
  height: 40px;
`;

export const HeaderText = styled.h1`
  color: black;
  font-size: 20px;
  font-weight: 600;
`;


// Container for full-screen background
export const Container = styled.div`
  display: flex;
  height: 100vh;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

// Login form container
export const FormWrapper = styled.form`
  background: white;
  padding: 40px 30px;
  border-radius: 12px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  width: 300px;
`;

// Form title
export const Title = styled.h2`
  text-align: center;
  margin-bottom: 24px;
  color: #333;
`;

interface InputProps {
  type?: string;
}

// Input fields
export const Input = styled.input.attrs<InputProps>((props) => ({
  type: props.type || 'text',
}))`
  padding: 10px 12px;
  margin-bottom: 16px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 16px;
`;

// Button component
export const Button = styled.button`
  padding: 10px;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background: #5a67d8;
  }
`;
