using System;
using API.Common;
using API.DTOs;
using API.Extenions;
using API.Models;
using API.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Endpoints;

public static class AccountEndpoints
{
    public static RouteGroupBuilder MapAccountEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/account").WithTags("account");
        group.MapPost("/register", async (HttpContext contex, UserManager<AppUser> userManager,
        [FromForm] string fullName, [FromForm] string email,
        [FromForm] string password, [FromForm] string userName, [FromForm] IFormFile? profileImage) =>
        {
            var userFromDb = await userManager.FindByEmailAsync(email);
            if (userFromDb is not null)
            {
                return Results.BadRequest(Response<String>.Failure("User already exist"));
            }
            if (profileImage is null)
            {
                return Results.BadRequest(Response<string>.Failure("Please Upload Image"));
            }
            var picture = await FileUpload.Upload(profileImage);
            picture = $"{contex.Request.Scheme}://{contex.Request.Host}/uploads/{picture}";
            var user = new AppUser
            {
                FullName = fullName,
                Email = email,
                UserName = userName,
                ProfileImage = picture
<<<<<<< HEAD
        };
=======
            };
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
            var result = await userManager.CreateAsync(user, password);
            if (!result.Succeeded)
            {
                return Results.BadRequest(Response<string>
            .Failure(result.Errors.Select(x => x.Description).FirstOrDefault()!));
            }
            return Results.Ok(Response<string>.Success("User created"));
        }).DisableAntiforgery();
        group.MapPost("/login", async (UserManager<AppUser> userManager, TokenService tokenService,
        LoginDTO dto) =>
        {
            if (dto is null)
            {
                return Results.BadRequest(Response<string>.Failure("Invalid Login Details"));
            }
            var user = await userManager.FindByEmailAsync(dto.Email);
            if (user is null)
            {
                return Results.BadRequest(Response<string>.Failure("User not Found"));
            }
            var result = await userManager.CheckPasswordAsync(user!, dto.Password);
            if (!result)
            {
                return Results.BadRequest(Response<string>.Failure("Invalid Login credientials"));
            }
            var token = tokenService.GenerateToken(user.Id, user.UserName!);
            return Results.Ok(Response<string>.Success(token, "LogIn Success"));
        });

        group.MapGet("/me", async (HttpContext context, UserManager<AppUser> userManager) =>
        {
            var currentLoggedInUserId = context.User.GetUserId()!;
            var currentLoggedInUser = await userManager.Users.SingleOrDefaultAsync(x => x.Id == currentLoggedInUserId.ToString());
            return Results.Ok(Response<AppUser>.Success(currentLoggedInUser!, "User fetch successfully"));
        }).RequireAuthorization();

        return group;
    }
}