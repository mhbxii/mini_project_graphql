using Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(BlogDbContext context)
    {
        // Ensure database is created
        await context.Database.MigrateAsync();

        // Check if data already exists
        if (await context.Users.AnyAsync())
        {
            return; // Database already seeded
        }

        // Seed Users
        var users = new List<User>
        {
            new User 
            { 
                Username = "alice",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password123")
            },
            new User 
            { 
                Username = "bob",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password123")
            },
            new User 
            { 
                Username = "charlie",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password123")
            },
            new User 
            { 
                Username = "diana",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("password123")
            }
        };

        context.Users.AddRange(users);
        await context.SaveChangesAsync();

        // Seed Posts
        var posts = new List<Post>
        {
            new Post
            {
                Title = "Getting Started with GraphQL",
                Content = "GraphQL is a query language for APIs and a runtime for fulfilling those queries with your existing data.",
                UserId = users[0].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-10)
            },
            new Post
            {
                Title = "Introduction to .NET 10",
                Content = ".NET 10 brings amazing performance improvements and new features for modern application development.",
                UserId = users[1].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-8)
            },
            new Post
            {
                Title = "PostgreSQL Best Practices",
                Content = "Learn how to optimize your PostgreSQL databases for better performance and scalability.",
                UserId = users[0].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-5)
            },
            new Post
            {
                Title = "Building APIs with HotChocolate",
                Content = "HotChocolate is a powerful GraphQL server for .NET that makes building APIs a breeze.",
                UserId = users[2].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-3)
            },
            new Post
            {
                Title = "Entity Framework Core Tips",
                Content = "Master EF Core with these essential tips and tricks for better data access.",
                UserId = users[3].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-1)
            }
        };

        context.Posts.AddRange(posts);
        await context.SaveChangesAsync();

        // Seed Comments
        var comments = new List<Comment>
        {
            new Comment
            {
                Content = "Great introduction! Very helpful.",
                PostId = posts[0].Id,
                UserId = users[1].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-9)
            },
            new Comment
            {
                Content = "I've been waiting for this. Thanks for sharing!",
                PostId = posts[0].Id,
                UserId = users[2].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-9)
            },
            new Comment
            {
                Content = "Can you elaborate on the performance improvements?",
                PostId = posts[1].Id,
                UserId = users[0].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-7)
            },
            new Comment
            {
                Content = "Excellent tips! Saved me hours of debugging.",
                PostId = posts[2].Id,
                UserId = users[3].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-4)
            },
            new Comment
            {
                Content = "HotChocolate is indeed amazing!",
                PostId = posts[3].Id,
                UserId = users[1].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-2)
            },
            new Comment
            {
                Content = "Looking forward to more posts like this.",
                PostId = posts[3].Id,
                UserId = users[0].Id,
                CreatedAt = DateTime.UtcNow.AddDays(-2)
            },
            new Comment
            {
                Content = "This is exactly what I needed!",
                PostId = posts[4].Id,
                UserId = users[2].Id,
                CreatedAt = DateTime.UtcNow.AddHours(-12)
            }
        };

        context.Comments.AddRange(comments);
        await context.SaveChangesAsync();

        Console.WriteLine("✅ Database seeded successfully!");
    }
}