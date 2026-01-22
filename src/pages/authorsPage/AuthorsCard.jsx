import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Link } from "react-router";

const AuthorsCard = ({ author, deleteCallback }) => {
  const deleteClickHandle = () => {
    if (deleteCallback) deleteCallback(author.id);
  };

  return (
    <Card sx={{ maxWidth: 345, height: "100%" }}>
      <CardHeader
        avatar={
          <Avatar
            sx={{ bgcolor: red[500] }}
            aria-label="author"
            src={author.image}
          ></Avatar>
        }
        action={
          <IconButton onClick={deleteClickHandle} color="error">
            <DeleteIcon />
          </IconButton>
        }
        title={`${author.firstName} ${author.lastName}`}
        subheader={author.country}
      />
      <CardMedia
        sx={{ objectFit: "cover" }}
        component="img"
        height="350"
        image={
          author.image
            ? author.image
            : "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1665px-No-Image-Placeholder.svg.png"
        }
        title={author.lastName}
      />
      <CardContent>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {author.birthday}
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <Link to={`update/${author.id}`}>
          <IconButton color="success" aria-label="edit">
            <EditIcon />
          </IconButton>
        </Link>
      </CardActions>
    </Card>
  );
};

export default AuthorsCard;
