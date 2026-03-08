import styled from "styled-components";

const Container = styled.div`
  display: flex;
  gap: 20px;
  align-items: flex-start;
  margin: 20px 0;
  border: 1px solid #e92121ff;
  padding: 20px;
  border-radius: 10px;
`;

const ImageContainer = styled.img`
  width: 200px;
  border-radius: 10px;
  display: block;
`;

const SongDetails = styled.div`
  text-align: center;
  width: 100%;
  flex: 1;
  text-align: left;
  flex: 1;
  text-align: left;

  h2 {
    margin-top: 0;
  }

  h3 {
    margin-top: 0;
  }
`;

const TrackList = styled.div`
  list-style: none;
  margin-top: 15px;

  h4 {
    list-style: none;
    padding: 0;
  }

  li {
    margin: 5px 0;
    cursor: pointer;
    text-decoration: none;

    ul {
      list-style: none;
    }

    li {
      margin: 5px;
    }
  }

  li a {
    text-decoration: none;
    color: #2cafd4ff;
  }

  li a:hover {
    background-color: #6921c2;
    color: #fff;
  }
`;

const AddButton = styled.button`
  background-color: #6194fb;
  color: #fff;
  border: none;
  border-radius: 5px;
  padding: 10px;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 15px;
  padding: 8px 16px;

  &:hover {
    background-color: #d99161;
  }
`;

export { Container, ImageContainer, SongDetails, TrackList, AddButton };
