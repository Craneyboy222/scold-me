CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_projects_user_id ON Projects(user_id);
CREATE INDEX idx_skills_user_id ON Skills(user_id);
CREATE INDEX idx_collaborations_project_id ON Collaborations(project_id);
CREATE INDEX idx_messages_sender_id ON Messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON Messages(receiver_id);
CREATE INDEX idx_notifications_user_id ON Notifications(user_id);