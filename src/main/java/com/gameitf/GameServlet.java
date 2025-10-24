package com.gameitf;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.HashMap;
import java.util.Map;

@WebServlet("/api/*")
public class GameServlet extends HttpServlet {
    private ObjectMapper objectMapper = new ObjectMapper();
    
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        String pathInfo = request.getPathInfo();
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        PrintWriter out = response.getWriter();
        
        if (pathInfo == null || pathInfo.equals("/")) {
            // Return game statistics or leaderboard
            Map<String, Object> gameStats = new HashMap<>();
            gameStats.put("message", "Welcome to Coin Craze!");
            gameStats.put("version", "1.0");
            gameStats.put("features", new String[]{
                "Auto-saver upgrade",
                "Interest boost",
                "Bank manager",
                "National mint"
            });
            
            out.print(objectMapper.writeValueAsString(gameStats));
        } else if (pathInfo.equals("/leaderboard")) {
            // Placeholder for future leaderboard functionality
            Map<String, Object> leaderboard = new HashMap<>();
            leaderboard.put("message", "Leaderboard coming soon!");
            leaderboard.put("topPlayers", new String[]{
                "Player1: 1,000,000 coins",
                "Player2: 500,000 coins",
                "Player3: 250,000 coins"
            });
            
            out.print(objectMapper.writeValueAsString(leaderboard));
        } else {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            Map<String, String> error = new HashMap<>();
            error.put("error", "Endpoint not found");
            out.print(objectMapper.writeValueAsString(error));
        }
    }
    
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        String pathInfo = request.getPathInfo();
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        PrintWriter out = response.getWriter();
        
        if (pathInfo == null || pathInfo.equals("/")) {
            // Handle game save requests
            Map<String, Object> result = new HashMap<>();
            result.put("status", "success");
            result.put("message", "Game saved successfully!");
            result.put("timestamp", System.currentTimeMillis());
            
            out.print(objectMapper.writeValueAsString(result));
        } else if (pathInfo.equals("/achievement")) {
            // Handle achievement unlocks
            Map<String, Object> achievement = new HashMap<>();
            achievement.put("status", "success");
            achievement.put("message", "Achievement unlocked!");
            achievement.put("achievement", "First Million Coins");
            
            out.print(objectMapper.writeValueAsString(achievement));
        } else {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            Map<String, String> error = new HashMap<>();
            error.put("error", "Endpoint not found");
            out.print(objectMapper.writeValueAsString(error));
        }
    }
}
