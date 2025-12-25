import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Nav = styled.nav`
  background: #222;
  padding: 16px;
  color: white;
  display: flex;
  gap: 20px;
`;

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Nav>
        <Link to="/animals">Animals</Link>
        <Link to="/categories">Categories</Link>
      </Nav>
      {children}
    </>
  );
};
