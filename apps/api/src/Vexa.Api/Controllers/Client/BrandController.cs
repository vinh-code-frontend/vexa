namespace Vexa.Api.Controllers;

public class BrandController() : ClientApiControllerBase
{
    [HttpGet]
    public async Task<ActionResult> GetAsync()
    {
        return Ok();
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult> GetDetailAsync([FromRoute] Guid id)
    {
        return Ok(id);
    }

    [HttpPost]
    public async Task<ActionResult> AddAsync()
    {
        return Ok();
    }

    [HttpPut("{id:guid}")]
    public async Task<ActionResult> UpdateAsync([FromRoute] Guid id)
    {
        return Ok(id);
    }

    [HttpDelete("{id:guid}")]
    public async Task<ActionResult> DeleteAsync([FromRoute] Guid id)
    {
        return NoContent();
    }
}
