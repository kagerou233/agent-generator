/**
 * Register page component.
 */

import React from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useNotification } from "../contexts/NotificationContext";
import { register } from "../api";

export function RegisterPage(): JSX.Element {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading } = useAuth();
  const { showError, showSuccess } = useNotification();
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [role, setRole] = React.useState<"admin" | "teacher" | "student">(
    "student",
  );
  const [invitationCode, setInvitationCode] = React.useState("");
  const [adminToken, setAdminToken] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography color="text.secondary">加载中...</Typography>
      </Box>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      showError("请输入用户名和密码");
      return;
    }

    if (password !== confirmPassword) {
      showError("两次输入的密码不一致");
      return;
    }

    if (role === "admin" && !adminToken) {
      showError("管理员注册需要管理员令牌");
      return;
    }

    if ((role === "teacher" || role === "student") && !invitationCode) {
      showError("教师和学生注册需要邀请码");
      return;
    }

    setLoading(true);
    try {
      await register({
        username,
        password,
        role,
        invitation_code: invitationCode || undefined,
        admin_token: adminToken || undefined,
      });
      showSuccess("注册成功，请登录");
      navigate("/login");
    } catch (error) {
      showError(error instanceof Error ? error.message : "注册失败");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="sm">
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            注册新账户
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="用户名"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              required
              autoFocus
            />
            <TextField
              fullWidth
              label="密码"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="确认密码"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              margin="normal"
              required
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>角色</InputLabel>
              <Select
                value={role}
                label="角色"
                onChange={(e) =>
                  setRole(e.target.value as "admin" | "teacher" | "student")
                }
              >
                <MenuItem value="student">学生</MenuItem>
                <MenuItem value="teacher">教师</MenuItem>
                <MenuItem value="admin">管理员</MenuItem>
              </Select>
            </FormControl>

            {role === "admin" && (
              <TextField
                fullWidth
                label="管理员令牌"
                value={adminToken}
                onChange={(e) => setAdminToken(e.target.value)}
                margin="normal"
                required
                helperText="管理员注册需要管理员令牌"
              />
            )}

            {(role === "teacher" || role === "student") && (
              <TextField
                fullWidth
                label="邀请码"
                value={invitationCode}
                onChange={(e) => setInvitationCode(e.target.value)}
                margin="normal"
                required
                helperText="请输入邀请码"
              />
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ mt: 3, mb: 2 }}
            >
              {loading ? "注册中..." : "注册"}
            </Button>
            <Button fullWidth variant="text" onClick={() => navigate("/login")}>
              已有账户？登录
            </Button>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}
