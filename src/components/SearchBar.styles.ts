import styled from "styled-components";

const SearchBarContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px;
  width: 100%;
  padding: 10px;
`;

const SearchBarInput = styled.input`
  width: 100%;
  padding: 5px;
  border-radius: 5px;
  border: 2px solid #6194fb;
  margin-bottom: 10px;
`;

export { SearchBarContainer, SearchBarInput };
