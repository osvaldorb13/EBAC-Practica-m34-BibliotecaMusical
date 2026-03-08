import styled from "styled-components";

const TrackDetailsPage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 20px 0;
  width: 100%;
  padding: 10px;

  img {
    width: 300px;
    border-radius: 10px;
  }
`;

const BackLink = styled.link`
  margin-top: 20px;
  background-color: #d99161;
  color: #fff;
  border: none;
  border-radius: 5px;
  padding: 10px;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 15px;
  padding: 8px 16px;
  text-decoration: none;
`;

export { TrackDetailsPage, BackLink };
