import { useState, useEffect } from "react";
import AuthorsCard from "./AuthorsCard";
import { Box, Grid, IconButton } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { Link } from "react-router";
import authorsJson from "./authors.json";
const AuthorsListPage = () => {
    const [authors, setAuthors] = useState([]);

    useEffect(() => {
        const localData = localStorage.getItem("authors");
        if (localData) {
            setAuthors(JSON.parse(localData));
        } else {
            const normalized = authorsJson.authors.map((a) => ({
                ...a,
                birthday:
                    typeof a.birthday === "string" && a.birthday.length >= 4
                        ? parseInt(a.birthday.substring(0, 4))
                        : a.birthday,
            }));
            setAuthors(normalized);
            localStorage.setItem("authors", JSON.stringify(normalized));
        }
    }, []);

    const deleteAuthor = (id) => {
        const newList = authors.filter((a) => a.id !== id);
        setAuthors(newList);
        localStorage.setItem("authors", JSON.stringify(newList));
    };

    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
            }}
        >
            <Grid container spacing={2} mx="100px" my="50px">
                {authors.map((a) => (
                    <Grid item size={4} key={a.id}>
                        <AuthorsCard author={a} deleteCallback={deleteAuthor} />
                    </Grid>
                ))}
                <Grid size={authors.length % 3 === 0 ? 12 : 4}>
                    <Box
                        width="100%"
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        height="100%"
                    >
                        <Link to="create">
                            <IconButton color="secondary">
                                <AddCircleIcon sx={{ fontSize: "3em" }} />
                            </IconButton>
                        </Link>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AuthorsListPage;