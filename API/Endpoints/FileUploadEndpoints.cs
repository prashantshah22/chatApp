using API.Common;
using API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Endpoints;

public static class FileUploadEndpoints
{
    public static RouteGroupBuilder MapFileUploadEndpoints(this WebApplication app)
    {
        var group = app.MapGroup("/api/files").WithTags("files");
        
        group.MapPost("/upload", [Authorize] async (HttpContext context, [FromForm] IFormFile file) =>
        {
            if (file == null || file.Length == 0)
            {
                return Results.BadRequest(Response<string>.Failure("No file provided"));
            }

            // Validate file size (max 10MB)
            const long maxFileSize = 10 * 1024 * 1024;
            if (file.Length > maxFileSize)
            {
                return Results.BadRequest(Response<string>.Failure("File size exceeds 10MB limit"));
            }

            try
            {
                var fileName = await FileUpload.Upload(file);
                var fileUrl = $"{context.Request.Scheme}://{context.Request.Host}/uploads/{fileName}";
                
                var fileInfo = new
                {
                    FileName = file.FileName,
                    FilePath = fileUrl,
                    FileType = file.ContentType,
                    FileSize = file.Length
                };

                return Results.Ok(Response<object>.Success(fileInfo, "File uploaded successfully"));
            }
            catch (Exception ex)
            {
                return Results.StatusCode(500);
            }
        }).DisableAntiforgery();

        return group;
    }
}
