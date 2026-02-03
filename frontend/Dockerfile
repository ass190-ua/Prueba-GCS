# [Feature: System] [Ticket: PAD-SYS-000-INFRA-T01]
FROM node:20-slim

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose port (Vite default is 5173, mapped to 5188 in compose)
EXPOSE 5173

# Run dev server
CMD ["npm", "run", "dev", "--", "--host"]
