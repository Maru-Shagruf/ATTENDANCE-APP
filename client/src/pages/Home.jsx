import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();

  const sections = [
    { title: "Faculty Dashboard", route: "/dashboard", color: "primary" },
    { title: "Student Search", route: "/student", color: "success" },
    { title: "Download Attendance", route: "/download", color: "info" },
  ];

  return (
    <div className="home-wrapper">
      <Container className="text-center py-5">
        <h1 className="mb-4 fw-bold text-grey shadow-text">
          🎓 Smart Attendance App
        </h1>
        <p className="lead text-white-10 mb-5">
          An effortless way to manage and track attendance in real-time.
        </p>
        <Row className="justify-content-center">
          {sections.map((section, index) => (
            <Col key={index} xs={10} sm={6} md={4} lg={3} className="mb-4">
              <Card className="home-card text-center">
                <Card.Body>
                  <Card.Title className="fw-semibold fs-5">{section.title}</Card.Title>
                  <Button
                    variant={section.color}
                    className="mt-3 rounded-pill px-4"
                    onClick={() => navigate(section.route)}>
                    Go
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Home;
