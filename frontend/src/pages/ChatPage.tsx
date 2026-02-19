/**
 * Chat page component - 主聊天页面
 */

import React from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  AppBar,
  Toolbar,
  IconButton,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useAuth } from "../hooks";
import { useNavigate } from "react-router-dom";

export function ChatPage(): JSX.Element {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* 顶部导航栏 */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            AI实验教学平台
          </Typography>
          <Typography variant="body2" sx={{ mr: 2 }}>
            {user?.username} (
            {user?.role === "admin"
              ? "管理员"
              : user?.role === "teacher"
                ? "教师"
                : "学生"}
            )
          </Typography>
          <IconButton color="inherit" onClick={handleLogout} title="退出登录">
            <LogoutIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* 主内容区 */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={2} sx={{ p: 4, mb: 3 }}>
          <Typography variant="h4" gutterBottom>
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
            这是主页面。
          </Typography>
        </Paper>

        {/* 功能区域 */}
        <Paper elevation={2} sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            快速开始
          </Typography>
          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: 2 }}>
            <Button variant="contained" disabled>
              创建新会话
            </Button>
            <Button variant="outlined" disabled>
              浏览实验
            </Button>
            <Button variant="outlined" disabled>
              查看历史
            </Button>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            更多功能正在开发中...
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
