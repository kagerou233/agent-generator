/**
 * Home page component (after login).
 */

import React from "react";
import { Box, Container, Typography, Button, Paper } from "@mui/material";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export function HomePage(): JSX.Element {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 4 }}>
      <Container maxWidth="lg">
        <Paper elevation={2} sx={{ p: 4 }}>
          <Typography variant="h3" gutterBottom>
            欢迎，{user?.username}！
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            角色：
            {user?.role === "admin"
              ? "管理员"
              : user?.role === "teacher"
                ? "教师"
                : "学生"}
          </Typography>
          <Typography variant="body1" paragraph>
            这是 Socratic Agent Generator 的主页面。
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            系统正在开发中，更多功能即将推出...
          </Typography>
          <Box sx={{ mt: 3 }}>
            <Button variant="contained" onClick={handleLogout}>
              退出登录
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
