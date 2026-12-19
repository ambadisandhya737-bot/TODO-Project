using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoAPI.Data;
using TodoAPI.Models;

namespace TodoAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TasksController : ControllerBase
    {
        private readonly TodoDbContext _context;
        private readonly ILogger<TasksController> _logger;

        public TasksController(TodoDbContext context, ILogger<TasksController> logger)
        {
            _context = context;
            _logger = logger;
        }

        // GET: api/tasks?search=abc&status=pending|completed
        [HttpGet]
        public async Task<ActionResult<IEnumerable<TodoTask>>> GetTasks(
            [FromQuery] string? search = null,
            [FromQuery] string? status = null)
        {
            try
            {
                var query = _context.Tasks.AsQueryable();

                if (!string.IsNullOrWhiteSpace(search))
                {
                    var term = search.Trim().ToLower();
                    query = query.Where(t => t.Title.ToLower().Contains(term));
                }

                if (!string.IsNullOrWhiteSpace(status))
                {
                    switch (status.Trim().ToLower())
                    {
                        case "completed":
                            query = query.Where(t => t.IsCompleted);
                            break;
                        case "pending":
                            query = query.Where(t => !t.IsCompleted);
                            break;
                    }
                }

                var tasks = await query
                    .OrderByDescending(t => t.CreatedDate)
                    .ThenByDescending(t => t.Id)
                    .ToListAsync();

                return Ok(tasks);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving tasks.");
                return StatusCode(500, new { message = "An error occurred while fetching tasks." });
            }
        }

        // GET: api/tasks/5
        [HttpGet("{id:int}")]
        public async Task<ActionResult<TodoTask>> GetTaskById(int id)
        {
            try
            {
                var task = await _context.Tasks.FindAsync(id);
                if (task == null)
                {
                    return NotFound(new { message = $"Task with ID {id} was not found." });
                }

                return Ok(task);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving task {TaskId}.", id);
                return StatusCode(500, new { message = "An error occurred while fetching the task." });
            }
        }

        // POST: api/tasks
        [HttpPost]
        public async Task<ActionResult<TodoTask>> CreateTask([FromBody] TodoTask newTask)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                newTask.Id = 0; // Let SQL Server generate the identity value
                newTask.Title = newTask.Title.Trim();
                newTask.Description = string.IsNullOrWhiteSpace(newTask.Description)
                    ? null
                    : newTask.Description.Trim();
                newTask.CreatedDate = DateTime.Now;

                _context.Tasks.Add(newTask);
                await _context.SaveChangesAsync();

                return CreatedAtAction(nameof(GetTaskById), new { id = newTask.Id }, newTask);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating task.");
                return StatusCode(500, new { message = "An error occurred while creating the task." });
            }
        }

        // PUT: api/tasks/5
        [HttpPut("{id:int}")]
        public async Task<ActionResult<TodoTask>> UpdateTask(int id, [FromBody] TodoTask updatedTask)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var existingTask = await _context.Tasks.FindAsync(id);
                if (existingTask == null)
                {
                    return NotFound(new { message = $"Task with ID {id} was not found." });
                }

                existingTask.Title = updatedTask.Title.Trim();
                existingTask.Description = string.IsNullOrWhiteSpace(updatedTask.Description)
                    ? null
                    : updatedTask.Description.Trim();
                existingTask.IsCompleted = updatedTask.IsCompleted;

                await _context.SaveChangesAsync();
                return Ok(existingTask);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating task {TaskId}.", id);
                return StatusCode(500, new { message = "An error occurred while updating the task." });
            }
        }

        // DELETE: api/tasks/5
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteTask(int id)
        {
            try
            {
                var task = await _context.Tasks.FindAsync(id);
                if (task == null)
                {
                    return NotFound(new { message = $"Task with ID {id} was not found." });
                }

                _context.Tasks.Remove(task);
                await _context.SaveChangesAsync();

                return NoContent();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting task {TaskId}.", id);
                return StatusCode(500, new { message = "An error occurred while deleting the task." });
            }
        }
    }
}
