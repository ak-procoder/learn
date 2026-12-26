---
title: "Advanced Cloud Topics"
summary: "Serverless computing, cloud-native applications, microservices, DevOps, and emerging trends"
duration: 300
order: 8
---

# Advanced Cloud Topics

## Introduction to Serverless Computing

### What is Serverless?

**Definition**: Cloud execution model where the cloud provider manages the server infrastructure

**Key Characteristic**: You focus on code, provider handles servers

**"Serverless" doesn't mean no servers**: Servers exist, you just don't manage them

### Serverless Principles

### No Server Management
- No provisioning
- No patching
- No maintenance
- No capacity planning

### Auto-Scaling
- Automatic scaling from zero
- Handles any load
- Scale to zero when idle

### Pay-per-Use
- Pay only for execution time
- No idle capacity costs
- Millisecond billing

### Event-Driven
- Triggered by events
- Asynchronous execution
- Event sources integration

### Serverless vs Traditional

| Aspect | Traditional | Serverless |
|--------|------------|------------|
| **Management** | You manage servers | Provider manages |
| **Scaling** | Manual or auto-scaling | Automatic instant scaling |
| **Pricing** | Pay for capacity | Pay per execution |
| **Idle Cost** | Yes | No |
| **Cold Start** | No | Yes |
| **Max Duration** | Unlimited | Limited (minutes) |
| **State** | Can be stateful | Stateless |

### Function as a Service (FaaS)

**Core of serverless computing**

**Characteristics**:
- Small, focused functions
- Event-triggered
- Stateless
- Short-lived
- Independently deployed

**Popular FaaS Platforms**:
- **AWS Lambda**: Most mature, 15 min max
- **Azure Functions**: Microsoft integration
- **Google Cloud Functions**: GCP integration
- **IBM Cloud Functions**: Based on Apache OpenWhisk
- **Alibaba Function Compute**

### Backend as a Service (BaaS)

**Cloud services for common backend needs**:

**Authentication**: Auth0, Firebase Auth, AWS Cognito

**Databases**: Firebase Realtime DB, DynamoDB, Cosmos DB

**Storage**: S3, Azure Blob, Cloud Storage

**APIs**: API Gateway, AppSync (GraphQL)

**Notifications**: SNS, Firebase Cloud Messaging

### Serverless Benefits

### Cost Efficiency
- No idle capacity
- Pay per execution
- Automatic optimization

### Developer Productivity
- Focus on code
- Faster time to market
- Less operations overhead

### Scalability
- Infinite scale (theoretically)
- Handles spikes automatically
- No pre-planning needed

### Reliability
- Provider manages availability
- Built-in redundancy
- Fault tolerance

### Serverless Challenges

### Cold Starts
- Initial latency when function starts
- Impact on user experience
- Mitigation strategies exist

### Vendor Lock-in
- Provider-specific APIs
- Migration difficulty
- Proprietary services

### Debugging Complexity
- Distributed tracing needed
- Limited local testing
- Different execution environment

### Execution Limits
- Time limits (seconds to minutes)
- Memory limits
- Payload size limits

### Statelessness
- Must use external storage
- Database connections overhead
- Caching challenges

### When to Use Serverless

**Good Fit**:
- Event-driven workloads
- Microservices
- APIs and backends
- Data processing
- Scheduled tasks (cron jobs)
- Chatbots
- IoT backends
- Image/video processing

**Not Ideal For**:
- Long-running processes
- High-performance computing
- Stateful applications
- Applications sensitive to cold starts
- When you need full control

### Serverless Architecture Patterns

### API Backend
- API Gateway + Lambda
- Microservices architecture
- RESTful or GraphQL

### Event Processing
- Stream processing
- File processing
- Database triggers  

### Scheduled Jobs
- Cron replacement
- Batch processing
- Report generation

### Real-time Data Processing
- IoT data streams
- Log processing
- Analytics pipelines

### Major Serverless Providers

**AWS**:
- Lambda (compute)
- API Gateway
- DynamoDB
- S3
- EventBridge

**Azure**:
- Azure Functions
- Logic Apps
- Event Grid
- Cosmos DB

**Google Cloud**:
- Cloud Functions
- Cloud Run
- Firestore
- Pub/Sub

### Future of Serverless

**Trends**:
- Containers + Serverless convergence
- Edge serverless
- Improved cold start times
- Better debugging tools
- Multi-cloud serverless
- Serverless databases
- Serverless machine learning

---

## AWS Lambda - Deep Dive

### AWS Lambda Overview

**Launched**: 2014

**Definition**: Event-driven, serverless compute service

**Execution Model**: Run code in response to events without provisioning servers

### How Lambda Works

### Function Anatomy

**Handler**: Entry point for execution

**Example (Node.js)**:
```javascript
exports.handler = async (event, context) => {
    // Your code here
    const response = {
        statusCode: 200,
        body: JSON.stringify('Hello from Lambda!'),
    };
    return response;
};
```

**Example (Python)**:
```python
def lambda_handler(event, context):
    return {
        'statusCode': 200,
        'body': json.dumps('Hello from Lambda!')
    }
```

### Event Sources

**AWS Services**:
- API Gateway (HTTP requests)
- S3 (object uploads)
- DynamoDB Streams
- SNS/SQS
- EventBridge
- CloudWatch Events

**Direct Invocation**:
- AWS SDK
- AWS CLI
- Other AWS services

### Execution Environment

**Cold Start**:
- Initialize execution environment
- Download code
- Start runtime
- Run initialization code
- Can take 100ms-several seconds

**Warm Start**:
- Reuse existing environment
- Much faster (ms)
- Environment reused for ~15 minutes

**Optimizations**:
- Keep functions warm (scheduled pings)
- Minimize dependencies
- Use Lambda SnapStart (Java)
- Provisioned Concurrency

### Lambda Configuration

### Runtime Support

**Supported Languages**:
- Node.js
- Python
- Java
- .NET (C#/PowerShell)
- Go
- Ruby
- Custom runtimes (via Lambda Layers)

### Resources

**Memory**: 128 MB to 10,240 MB (10 GB)
- CPU scales with memory
- More memory = more CPU

**Timeout**: Max 15 minutes

**Storage**: 512 MB to 10 GB ephemeral (/tmp)

**Concurrency**: 1000 concurrent executions (default, can increase)

### Environment Variables

```javascript
const dbHost = process.env.DB_HOST;
const apiKey = process.env.API_KEY;
```

**Use for**:
- Configuration
- Secrets (with KMS encryption)
- Feature flags

### Triggers and Destinations

**Triggers**: What invokes your function

**Destinations**: Where to send results
- On success: Another Lambda, SNS, SQS, EventBridge
- On failure: DLQ, error handling

### Lambda Pricing

**Charges**:

**Requests**: $0.20 per 1M requests

**Duration**: Based on GB-seconds
- Memory allocated × execution time
- $0.0000166667 per GB-second

**Example**:
- 1M executions
- 512 MB memory
- 1 second each
- Cost: ~$13/month

**Free Tier**:
- 1M free requests per month
- 400,000 GB-seconds compute time

### Best Practices

### Code Optimization

**Minimize Package Size**:
- Smaller packages = faster cold starts
- Use Lambda Layers for dependencies
- Tree-shake dependencies

**Reuse Resources**:
```javascript
// Initialize outside handler (reused)
const dbConnection = createConnection();

exports.handler = async (event) => {
    // Use connection
    const result = await dbConnection.query(...);
    return result;
};
```

**Async Where Possible**:
- Non-blocking I/O
- Parallel operations
- Better performance

### Security

**Least Privilege IAM**:
- Minimum necessary permissions
- Function-specific roles

**Environment Variables Encryption**:
- Use KMS for secrets
- Or use AWS Secrets Manager

**VPC Configuration**:
- Access private resources
- Note: Cold start impact

### Monitoring

**CloudWatch Logs**:
- Automatic logging
- stdout/stderr captured

**CloudWatch Metrics**:
- Invocations
- Duration
- Errors
- Throttles
- Concurrent executions

**X-Ray Tracing**:
- Distributed tracing
- Performance analysis
- Bottleneck identification

### Error Handling

**Retry Behavior**:
- Synchronous: Client retries
- Asynchronous: Lambda retries twice
- Stream-based: Retry until success or data expires

**Dead Letter Queues**:
- SQS or SNS
- Failed event storage
- Manual processing

### Advanced Features

### Lambda Layers
- Share code across functions
- Manage dependencies centrally
- Up to 5 layers per function
- Max 250 MB total

### Provisioned Concurrency
- Pre-initialized environments
- Eliminate cold starts
- Additional cost
- Critical for latency-sensitive apps

### Lambda@Edge
- Run at CloudFront edge locations
- Low latency globally
- Customize CDN behavior

### Container Images
- Package as container (up to 10 GB)
- Use familiar tools
- More flexibility

### Common Patterns

### API Backend
```
API Gateway → Lambda → DynamoDB
```

### File Processing
```
S3 Upload → Lambda → Process → Store
```

### Stream Processing
```
Kinesis → Lambda → Transform → S3/DB
```

### Scheduled Tasks
```
EventBridge Rule → Lambda → Execute Task
```

### Limitations

- 15 minute max execution
- 10 GB max memory
- 250 MB deployment package (direct)
- 10 GB container image
- 6 MB synchronous payload
- 256 KB asynchronous payload
- /tmp storage only persistent within invocation

---

## Azure Functions Deep Dive

# Azure Functions Deep Dive

Azure Functions is Microsoft's serverless compute platform that enables event-driven code execution without managing infrastructure. This deep dive explores advanced concepts, patterns, and best practices.

### Function Anatomy

### Function Structure

```csharp
using Microsoft.Azure.WebJobs;
using Microsoft.Extensions.Logging;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

public static class MyFunctions
{
    [FunctionName("HttpTrigger")]
    public static async Task<IActionResult> Run(
        [HttpTrigger(AuthorizationLevel.Function, "get", "post")] HttpRequest req,
        ILogger log)
    {
        log.LogInformation("C# HTTP trigger function processed a request.");
        
        string name = req.Query["name"];
        string requestBody = await new StreamReader(req.Body).ReadToEndAsync();
        dynamic data = JsonConvert.DeserializeObject(requestBody);
        name = name ?? data?.name;
        
        return name != null
            ? (ActionResult)new OkObjectResult($"Hello, {name}")
            : new BadRequestObjectResult("Please pass a name");
    }
}
```

### Python Function

```python
import azure.functions as func
import logging
import json

app = func.FunctionApp()

@app.function_name(name="HttpTrigger")
@app.route(route="hello", auth_level=func.AuthLevel.FUNCTION)
def main(req: func.HttpRequest) -> func.HttpResponse:
    logging.info('Python HTTP trigger function processed a request.')
    
    name = req.params.get('name')
    if not name:
        try:
            req_body = req.get_json()
        except ValueError:
            pass
        else:
            name = req_body.get('name')
    
    if name:
        return func.HttpResponse(f"Hello, {name}!")
    else:
        return func.HttpResponse(
            "Pass a name in the query string or request body",
            status_code=400
        )
```

### Triggers and Bindings

### Trigger Types

**HTTP Trigger:**
```csharp
[FunctionName("HttpExample")]
public static async Task<IActionResult> Run(
    [HttpTrigger(AuthorizationLevel.Anonymous, "get", "post", Route = "products/{id}")] 
    HttpRequest req,
    string id,
    ILogger log)
{
    log.LogInformation($"Getting product {id}");
    return new OkObjectResult(new { ProductId = id });
}
```

**Timer Trigger (Cron):**
```csharp
[FunctionName("TimerTrigger")]
public static void Run(
    [TimerTrigger("0 */5 * * * *")] TimerInfo myTimer,
    ILogger log)
{
    log.LogInformation($"Timer triggered at: {DateTime.Now}");
}
```

**Queue Trigger:**
```csharp
[FunctionName("QueueTrigger")]
public static void Run(
    [QueueTrigger("myqueue")] string myQueueItem,
    ILogger log)
{
    log.LogInformation($"Processing queue item: {myQueueItem}");
}
```

**Blob Trigger:**
```csharp
[FunctionName("BlobTrigger")]
public static void Run(
    [BlobTrigger("samples/{name}", Connection = "AzureWebJobsStorage")] Stream myBlob,
    string name,
    ILogger log)
{
    log.LogInformation($"Blob trigger function processed blob\n Name:{name} \n Size: {myBlob.Length} Bytes");
}
```

**Event Grid Trigger:**
```csharp
[FunctionName("EventGridTrigger")]
public static void Run(
    [EventGridTrigger] EventGridEvent eventGridEvent,
    ILogger log)
{
    log.LogInformation(eventGridEvent.Data.ToString());
}
```

**Cosmos DB Trigger:**
```csharp
[FunctionName("CosmosDBTrigger")]
public static void Run(
    [CosmosDBTrigger(
        databaseName: "mydb",
        collectionName: "items",
        ConnectionStringSetting = "CosmosDBConnection",
        LeaseCollectionName = "leases",
        CreateLeaseCollectionIfNotExists = true)] IReadOnlyList<Document> documents,
    ILogger log)
{
    foreach (var doc in documents)
    {
        log.LogInformation($"Document Id: {doc.Id}");
    }
}
```

### Output Bindings

**Multiple Bindings:**
```csharp
[FunctionName("MultipleBindings")]
public static async Task Run(
    [HttpTrigger(AuthorizationLevel.Function, "post")] HttpRequest req,
    [Queue("output-queue")] IAsyncCollector<string> queueOutput,
    [Blob("output-container/{rand-guid}.txt")] TextWriter blobOutput,
    [CosmosDB(
        databaseName: "mydb",
        collectionName: "items",
        ConnectionStringSetting = "CosmosDBConnection")] IAsyncCollector<dynamic> cosmosOutput,
    ILogger log)
{
    string requestBody = await new StreamReader(req.Body).ReadToEndAsync();
    
    // Write to queue
    await queueOutput.AddAsync(requestBody);
    
    // Write to blob
    await blobOutput.WriteAsync(requestBody);
    
    // Write to Cosmos DB
    await cosmosOutput.AddAsync(new { data = requestBody, timestamp = DateTime.UtcNow });
}
```

### Durable Functions

Stateful functions for complex orchestrations.

### Function Chaining

```csharp
[FunctionName("ChainOrchestrator")]
public static async Task<object> RunOrchestrator(
    [OrchestrationTrigger] IDurableOrchestrationContext context)
{
    var x = await context.CallActivityAsync<object>("F1", null);
    var y = await context.CallActivityAsync<object>("F2", x);
    var z = await context.CallActivityAsync<object>("F3", y);
    return z;
}

[FunctionName("F1")]
public static string Activity1([ActivityTrigger] string input)
{
    return "Step 1 completed";
}
```

### Fan-Out/Fan-In

```csharp
[FunctionName("FanOutFanIn")]
public static async Task<long> Run(
    [OrchestrationTrigger] IDurableOrchestrationContext context)
{
    var parallelTasks = new List<Task<int>>();
    
    // Fan out
    for (int i = 0; i < 10; i++)
    {
        Task<int> task = context.CallActivityAsync<int>("ProcessItem", i);
        parallelTasks.Add(task);
    }
    
    // Fan in
    await Task.WhenAll(parallelTasks);
    
    // Aggregate results
    var sum = parallelTasks.Sum(t => t.Result);
    return sum;
}

[FunctionName("ProcessItem")]
public static int ProcessItem([ActivityTrigger] int itemNumber, ILogger log)
{
    log.LogInformation($"Processing item {itemNumber}");
    return itemNumber * 2;
}
```

### Human Interaction Pattern

```csharp
[FunctionName("ApprovalWorkflow")]
public static async Task Run(
    [OrchestrationTrigger] IDurableOrchestrationContext context)
{
    var request = context.GetInput<ApprovalRequest>();
    
    // Send approval request
    await context.CallActivityAsync("SendApprovalRequest", request);
    
    // Wait for approval (with timeout)
    using (var timeoutCts = new CancellationTokenSource())
    {
        DateTime expiration = context.CurrentUtcDateTime.AddHours(72);
        Task timeoutTask = context.CreateTimer(expiration, timeoutCts.Token);
        Task<bool> approvalTask = context.WaitForExternalEvent<bool>("ApprovalEvent");
        
        Task winner = await Task.WhenAny(approvalTask, timeoutTask);
        
        if (winner == approvalTask)
        {
            timeoutCts.Cancel();
            bool approved = approvalTask.Result;
            
            if (approved)
            {
                await context.CallActivityAsync("ProcessApproval", request);
            }
            else
            {
                await context.CallActivityAsync("SendRejectionNotification", request);
            }
        }
        else
        {
            await context.CallActivityAsync("EscalateApproval", request);
        }
    }
}
```

### Performance Optimization

### Connection Pooling

```csharp
// ❌ Don't create new instances per invocation
public static async Task BadExample([TimerTrigger("0 */5 * * * *")] TimerInfo timer)
{
    using (var client = new HttpClient())  // Bad: creates new connection
    {
        await client.GetAsync("https://api.example.com");
    }
}

// ✅ Use static client
private static readonly HttpClient httpClient = new HttpClient();

public static async Task GoodExample([TimerTrigger("0 */5 * * * *")] TimerInfo timer)
{
    await httpClient.GetAsync("https://api.example.com");  // Good: reuses connection
}
```

### Async/Await Properly

```csharp
// ✅ Good: Proper async
[FunctionName("AsyncFunction")]
public static async Task<IActionResult> Run(
    [HttpTrigger(AuthorizationLevel.Function, "get")] HttpRequest req,
    [Blob("container/file.txt")] string blobContent,
    [CosmosDB("db", "collection", Connection = "CosmosDB")] IAsyncCollector<dynamic> output)
{
    var data = JsonConvert.DeserializeObject<MyData>(blobContent);
    await output.AddAsync(data);
    return new OkResult();
}
```

### Batch Processing

```csharp
[FunctionName("BatchProcessor")]
public static async Task Run(
    [QueueTrigger("batch-queue", Connection = "Storage")] string[] messages,
    ILogger log)
{
    log.LogInformation($"Processing batch of {messages.Length} messages");
    
    var tasks = messages.Select(async msg =>
    {
        await ProcessMessageAsync(msg);
    });
    
    await Task.WhenAll(tasks);
}
```

### Security Best Practices

### Using Managed Identity

```csharp
[FunctionName("ManagedIdentityExample")]
public static async Task Run(
    [HttpTrigger(AuthorizationLevel.Function)] HttpRequest req,
    ILogger log)
{
    var credential = new DefaultAzureCredential();
    
    // Access Key Vault
    var keyVaultClient = new SecretClient(
        new Uri("https://myvault.vault.azure.net/"),
        credential
    );
    
    var secret = await keyVaultClient.GetSecretAsync("my-secret");
    
    // Access Blob Storage
    var blobServiceClient = new BlobServiceClient(
        new Uri("https://mystorage.blob.core.windows.net/"),
        credential
    );
}
```

### API Key Validation

```csharp
[FunctionName("SecureFunction")]
public static async Task<IActionResult> Run(
    [HttpTrigger(AuthorizationLevel.Function, "get", "post")] HttpRequest req,
    ILogger log)
{
    // Validate API key from header
    if (!req.Headers.TryGetValue("X-API-Key", out var apiKey) ||
        apiKey != Environment.GetEnvironmentVariable("VALID_API_KEY"))
    {
        return new UnauthorizedResult();
    }
    
    // Process request
    return new OkObjectResult("Authorized");
}
```

### Monitoring and Debugging

### Application Insights Integration

```csharp
[FunctionName("TrackedFunction")]
public static async Task Run(
    [HttpTrigger(AuthorizationLevel.Function)] HttpRequest req,
    ILogger log)
{
    var telemetryClient = new TelemetryClient();
    
    using (var operation = telemetryClient.StartOperation<RequestTelemetry>("CustomOperation"))
    {
        telemetryClient.TrackEvent("CustomEvent", new Dictionary<string, string>
        {
            { "userId", req.Query["userId"] },
            { "timestamp", DateTime.UtcNow.ToString() }
        });
        
        try
        {
            await ProcessRequestAsync(req);
            operation.Telemetry.Success = true;
        }
        catch (Exception ex)
        {
            telemetryClient.TrackException(ex);
            operation.Telemetry.Success = false;
            throw;
        }
    }
}
```

### Structured Logging

```csharp
[FunctionName("StructuredLogging")]
public static void Run(
    [QueueTrigger("myqueue")] string message,
    ILogger log)
{
    log.LogInformation("Processing message {MessageId} at {Timestamp}", 
        message, DateTime.UtcNow);
    
    log.LogMetric("MessageLength", message.Length);
    
    using (log.BeginScope(new Dictionary<string, object>
    {
        ["MessageId"] = message,
        ["ProcessingTime"] = DateTime.UtcNow
    }))
    {
        log.LogInformation("Message processed successfully");
    }
}
```

### Cost Optimization

### Cold Start Mitigation

```json
{
  "version": "2.0",
  "extensions": {
    "http": {
      "routePrefix": "api"
    }
  },
  "functionTimeout": "00:10:00",
  "healthMonitor": {
    "enabled": true,
    "healthCheckInterval": "00:00:10",
    "healthCheckThreshold": 6
  }
}
```

### Execution Plan Selection

| Plan | Use When | Pricing |
|------|----------|---------|
| **Consumption** | Variable load, cost-sensitive | Pay per execution |
| **Premium** | Avoid cold starts, VNet integration | Always-on, higher cost |
| **Dedicated** | Predictable load, existing App Service | App Service plan cost |

### Best Practices

1. **Use dependency injection** for better testability
2. **Implement idempotency** for queue/event triggers
3. **Set appropriate timeouts** (default 5 min, max 10 min)
4. **Use async/await** properly
5. **Leverage static clients** for connections
6. **Monitor with Application Insights**
7. **Use managed identities** instead of connection strings
8. **Implement proper error handling**
9. **Use Durable Functions** for complex workflows
10. **Test locally** with Azure Functions Core Tools

Azure Functions provides powerful serverless capabilities for building event-driven applications with enterprise-grade features and extensive Azure service integration.

---

## Google Cloud Functions Deep Dive

# Google Cloud Functions Deep Dive

Google Cloud Functions is GCP's event-driven serverless compute platform. This guide explores advanced features, patterns, and best practices for building production-grade serverless applications.

### Function Generations

### 1st Gen vs 2nd Gen

| Feature | 1st Gen | 2nd Gen |
|---------|---------|---------|
| **Runtime** | Node.js, Python, Go, Java, .NET, Ruby, PHP | Same + custom containers |
| **Max Duration** | 9 minutes | 60 minutes |
| **Max Memory** | 8 GB | 32 GB |
| **Max CPU** | 2 vCPU | 4 vCPU |
| **Concurrency** | 1 per instance | 1-1000 per instance |
| **Min Instances** | 0 | 0-1000 |
| **Infrastructure** | Cloud Function-specific | Cloud Run |
| **VPC** | VPC Connector | Native VPC |
| **EventArc** | Limited | Full support |

### Migrating to 2nd Gen

```python
# 1st Gen
def hello_world(request):
    return 'Hello World!'

# 2nd Gen
import functions_framework

@functions_framework.http
def hello_world(request):
    return 'Hello World!'
```

### HTTP Functions

### Basic HTTP Function (2nd Gen)

```python
import functions_framework
from flask import Request, jsonify

@functions_framework.http
def http_function(request: Request):
    """HTTP endpoint with JSON response."""
    
    # Handle CORS
    if request.method == 'OPTIONS':
        headers = {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '3600'
        }
        return ('', 204, headers)
    
    # Set CORS headers for main request
    headers = {'Access-Control-Allow-Origin': '*'}
    
    # Handle request
    if request.method == 'GET':
        name = request.args.get('name', 'World')
        return (jsonify({'message': f'Hello, {name}!'}), 200, headers)
    
    elif request.method == 'POST':
        request_json = request.get_json(silent=True)
        if request_json and 'name' in request_json:
            name = request_json['name']
            return (jsonify({'message': f'Hello, {name}!'}), 200, headers)
        else:
            return (jsonify({'error': 'Invalid request'}), 400, headers)
```

### Authentication

```python
import functions_framework
from google.auth.transport import requests
from google.oauth2 import id_token

@functions_framework.http
def secure_function(request):
    """Validate JWT token."""
    
    # Get the token from Authorization header
    auth_header = request.headers.get('Authorization', '')
    if not auth_header.startswith('Bearer '):
        return ('Unauthorized', 401)
    
    token = auth_header.split(' ')[1]
    
    try:
        # Verify token
        claims = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            audience='YOUR_CLIENT_ID'
        )
        
        # Token is valid
        user_id = claims['sub']
        return f'Authenticated as {user_id}'
        
    except ValueError:
        return ('Invalid token', 401)
```

### Event-Driven Functions

### Cloud Storage Trigger

```python
import functions_framework
from google.cloud import storage
from google.cloud import vision

@functions_framework.cloud_event
def process_image(cloud_event):
    """Process uploaded image."""
    
    data = cloud_event.data
    bucket_name = data['bucket']
    file_name = data['name']
    
    print(f'Processing file: {file_name} from bucket: {bucket_name}')
    
    # Initialize clients
    storage_client = storage.Client()
    vision_client = vision.ImageAnnotatorClient()
    
    # Get image from Storage
    bucket = storage_client.bucket(bucket_name)
    blob = bucket.blob(file_name)
    
    # Analyze image
    image = vision.Image()
    image.source.image_uri = f'gs://{bucket_name}/{file_name}'
    
    response = vision_client.label_detection(image=image)
    labels = response.label_annotations
    
    # Save results
    result_blob = bucket.blob(f'results/{file_name}.json')
    result_blob.upload_from_string(
        json.dumps([label.description for label in labels])
    )
    
    print(f'Labels found: {[label.description for label in labels]}')
```

### Pub/Sub Trigger

```python
import functions_framework
import base64
import json
from google.cloud import firestore

@functions_framework.cloud_event
def pubsub_processor(cloud_event):
    """Process Pub/Sub message."""
    
    # Decode message
    message_data = base64.b64decode(cloud_event.data['message']['data']).decode()
    message_dict = json.loads(message_data)
    
    print(f'Received message: {message_dict}')
    
    # Process message
    db = firestore.Client()
    doc_ref = db.collection('events').document()
    doc_ref.set({
        'data': message_dict,
        'timestamp': firestore.SERVER_TIMESTAMP,
        'message_id': cloud_event.data['message']['messageId']
    })
    
    print(f'Saved to Firestore')
```

### Firestore Trigger

```python
import functions_framework
from google.cloud import firestore

@functions_framework.cloud_event
def on_document_create(cloud_event):
    """Triggered when document is created."""
    
    # Get document data
    data = cloud_event.data
    value = data.get('value', {})
    fields = value.get('fields', {})
    
    # Extract field values
    user_id = fields.get('userId', {}).get('stringValue', '')
    amount = fields.get('amount', {}).get('doubleValue', 0)
    
    print(f'New order: User {user_id}, Amount ${amount}')
    
    # Process order
    if amount > 1000:
        # High-value order notification
        send_notification(user_id, amount)
```

### Eventarc Trigger (2nd Gen)

```python
import functions_framework
from cloudevents.http import CloudEvent

@functions_framework.cloud_event
def on_audit_log(cloud_event: CloudEvent):
    """Triggered by Audit Log events via Eventarc."""
    
    # Get event data
    data = cloud_event.data
    
    # Extract audit log details
    resource = data.get('resource', {})
    method_name = data.get('protoPayload', {}).get('methodName', '')
    principal = data.get('protoPayload', {}).get('authenticationInfo', {}).get('principalEmail', '')
    
    print(f'Audit event: {method_name} by {principal} on {resource}')
    
    # Process security-sensitive events
    if 'delete' in method_name.lower():
        alert_security_team(principal, method_name, resource)
```

### Advanced Patterns

### Retry Logic with Exponential Backoff

```python
import functions_framework
import time
from google.api_core import retry

@functions_framework.cloud_event
def retry_function(cloud_event):
    """Function with retry logic."""
    
    @retry.Retry(
        predicate=retry.if_exception_type(Exception),
        initial=1.0,
        maximum=60.0,
        multiplier=2.0,
        deadline=300.0
    )
    def process_with_retry():
        # Your logic here
        result = call_external_api()
        return result
    
    try:
        result = process_with_retry()
        print(f'Success: {result}')
    except Exception as e:
        print(f'Failed after retries: {e}')
        # Handle permanent failure
```

### Idempotent Processing

```python
import functions_framework
from google.cloud import firestore
import hashlib

@functions_framework.cloud_event
def idempotent_processor(cloud_event):
    """Ensure function executes only once per event."""
    
    db = firestore.Client()
    
    # Generate unique ID from event
    event_id = cloud_event.data.get('message', {}).get('messageId', '')
    
    # Check if already processed
    doc_ref = db.collection('processed_events').document(event_id)
    doc = doc_ref.get()
    
    if doc.exists:
        print(f'Event {event_id} already processed, skipping')
        return
    
    try:
        # Process event
        result = process_event(cloud_event.data)
        
        # Mark as processed
        doc_ref.set({
            'processed_at': firestore.SERVER_TIMESTAMP,
            'result': result
        })
        
        print(f'Event {event_id} processed successfully')
        
    except Exception as e:
        print(f'Error processing event {event_id}: {e}')
        raise
```

### Fan-Out Pattern

```python
import functions_framework
from google.cloud import pubsub_v1
import json

@functions_framework.http
def fan_out(request):
    """Fan out work to multiple workers."""
    
    request_json = request.get_json()
    items = request_json.get('items', [])
    
    publisher = pubsub_v1.PublisherClient()
    topic_path = publisher.topic_path('PROJECT_ID', 'worker-topic')
    
    futures = []
    for item in items:
        # Publish each item to Pub/Sub
        data = json.dumps(item).encode('utf-8')
        future = publisher.publish(topic_path, data)
        futures.append(future)
    
    # Wait for all publishes to complete
    for future in futures:
        future.result()
    
    return {'status': 'success', 'items_queued': len(items)}

@functions_framework.cloud_event
def worker(cloud_event):
    """Worker function to process individual items."""
    
    import base64
    message_data = base64.b64decode(cloud_event.data['message']['data'])
    item = json.loads(message_data)
    
    # Process item
    result = process_item(item)
    print(f'Processed item: {result}')
```

### Performance Optimization

### Connection Pooling

```python
import functions_framework
from google.cloud import firestore

# Initialize outside function (cold start only)
db = firestore.Client()

@functions_framework.http
def optimized_function(request):
    """Reuse Firestore client across invocations."""
    
    # Use cached client
    doc_ref = db.collection('users').document('user123')
    doc = doc_ref.get()
    
    return {'data': doc.to_dict()}
```

### Minimize Cold Starts

```yaml
# function.yaml
availableMemoryMb: 256
timeout: 60s
minInstances: 1  # Keep at least 1 instance warm
maxInstances: 100
```

```bash
# Deploy with min instances
gcloud functions deploy my-function \
  --gen2 \
  --runtime python311 \
  --trigger-http \
  --min-instances 1 \
  --max-instances 100
```

### Concurrency (2nd Gen)

```bash
# Deploy with concurrency
gcloud functions deploy concurrent-function \
  --gen2 \
  --runtime python311 \
  --trigger-http \
  --concurrency 80
```

### Security Best Practices

###Using Secret Manager

```python
import functions_framework
from google.cloud import secretmanager

def access_secret():
    """Access secret from Secret Manager."""
    client = secretmanager.SecretManagerServiceClient()
    name = f"projects/PROJECT_ID/secrets/api-key/versions/latest"
    response = client.access_secret_version(request={"name": name})
    return response.payload.data.decode('UTF-8')

@functions_framework.http
def secure_function(request):
    """Use secrets securely."""
    api_key = access_secret()
    # Use api_key
    return 'Success'
```

### Service Account Permissions

```bash
# Create service account
gcloud iam service-accounts create function-sa \
  --display-name "Function Service Account"

# Grant Cloud SQL access
gcloud projects add-iam-policy-binding PROJECT_ID \
  --member serviceAccount:function-sa@PROJECT_ID.iam.gserviceaccount.com \
  --role roles/cloudsql.client

# Deploy function with service account
gcloud functions deploy my-function \
  --service-account function-sa@PROJECT_ID.iam.gserviceaccount.com
```

### Monitoring and Debugging

### Structured Logging

```python
import functions_framework
import json
from google.cloud import logging as cloud_logging

# Initialize logging client
logging_client = cloud_logging.Client()
logger = logging_client.logger('my-function')

@functions_framework.http
def logged_function(request):
    """Function with structured logging."""
    
    # Structured log entry
    logger.log_struct({
        'message': 'Processing request',
        'user_id': request.args.get('user_id'),
        'timestamp': datetime.datetime.utcnow().isoformat(),
        'severity': 'INFO'
    })
    
    try:
        result = process_request(request)
        
        logger.log_struct({
            'message': 'Request processed successfully',
            'result': result,
            'severity': 'INFO'
        })
        
        return {'status': 'success', 'result': result}
        
    except Exception as e:
        logger.log_struct({
            'message': 'Error processing request',
            'error': str(e),
            'severity': 'ERROR'
        })
        raise
```

### Cloud Trace Integration

```python
from opencensus.ext.stackdriver import trace_exporter
from opencensus.trace.samplers import AlwaysOnSampler
from opencensus.trace.tracer import Tracer

exporter = trace_exporter.StackdriverExporter()
tracer = Tracer(exporter=exporter, sampler=AlwaysOnSampler())

@functions_framework.http
def traced_function(request):
    """Function with distributed tracing."""
    
    with tracer.span(name='process_request'):
        # Your code here
        result = process_data()
        
        with tracer.span(name='save_to_database'):
           save_result(result)
    
    return {'status': 'success'}
```

### Cost Optimization

### Pricing (us-central1)

```
Invocations: $0.40 per million (1st 2M free)
Compute time:
- Memory: $0.0000025 per GB-second
- vCPU: $0.0000100 per vCPU-second
Networking: $0.12 per GB egress
```

### Optimization Strategies

1. **Right-size memory**: Test optimal memory allocation
2. **Minimize cold starts**: Use min instances for critical functions
3. **Use concurrency**: Reduce total instances needed (2nd Gen)
4. **Optimize dependencies**: Smaller deployment packages
5. **Cache connections**: Reuse clients across invocations
6. **Use async**: Improve throughput per instance
7. **Set appropriate timeouts**: Avoid paying for hung functions

### Best Practices

1. **Use 2nd Gen** for new functions
2. **Implement idempotency** for event triggers
3. **Set min/max instances** based on load
4. **Use Secret Manager** for sensitive data
5. **Enable Cloud Trace** for debugging
6. **Implement structured logging**
7. **Test locally** with Functions Framework
8. **Use VPC** for private resources
9. **Monitor with Cloud Monitoring**
10. **Implement proper error handling**

Google Cloud Functions provides a powerful serverless platform with excellent integration into the GCP ecosystem, making it ideal for event-driven architectures and microservices.

---

## Serverless Frameworks and Tools

# Serverless Frameworks and Tools

Serverless frameworks simplify deploying and managing serverless applications across cloud providers. This guide covers the most popular frameworks and tools for serverless development.

### The Serverless Framework

Cross-cloud serverless application framework.

### Installation and Setup

```bash
# Install Serverless Framework
npm install -g serverless

# Create new project
serverless create --template aws-nodejs --path my-service
cd my-service

# Or for other templates
serverless create --template aws-python3
serverless create --template azure-nodejs
serverless create --template google-nodejs
```

### serverless.yml Configuration

```yaml
service: my-api

provider:
  name: aws
  runtime: nodejs18.x
  stage: ${opt:stage, 'dev'}
  region: us-east-1
  memorySize: 256
  timeout: 30
  
  environment:
    STAGE: ${self:provider.stage}
    DB_TABLE: ${self:custom.tableName}
  
  iam:
    role:
      statements:
        - Effect: Allow
          Action:
            - dynamodb:PutItem
            - dynamodb:GetItem
            - dynamodb:Query
          Resource: !GetAtt UsersTable.Arn

functions:
  createUser:
    handler: handlers/users.create
    events:
      - http:
          path: users
          method: post
          cors: true
          authorizer:
            name: authorizerFunc
            resultTtlInSeconds: 300
  
  getUser:
    handler: handlers/users.get
    events:
      - http:
          path: users/{id}
          method: get
          cors: true
  
  processQueue:
    handler: handlers/queue.process
    events:
      - sqs:
          arn: !GetAtt ProcessQueue.Arn
          batchSize: 10

  cronJob:
    handler: handlers/cron.run
    events:
      - schedule:
          rate: rate(1 hour)
          enabled: true

resources:
  Resources:
    UsersTable:
      Type: AWS::DynamoDB::Table
      Properties:
        TableName: ${self:custom.tableName}
        BillingMode: PAY_PER_REQUEST
        AttributeDefinitions:
          - AttributeName: userId
            AttributeType: S
        KeySchema:
          - AttributeName: userId
            KeyType: HASH
    
    ProcessQueue:
      Type: AWS::SQS::Queue
      Properties:
        QueueName: ${self:service}-${self:provider.stage}-process-queue

custom:
  tableName: ${self:service}-${self:provider.stage}-users

plugins:
  - serverless-offline
  - serverless-plugin-typescript
  - serverless-domain-manager
```

### Deployment

```bash
# Deploy to dev
serverless deploy

# Deploy to specific stage
serverless deploy --stage production --region eu-west-1

# Deploy single function
serverless deploy function -f createUser

# Remove service
serverless remove
```

### Local Development

```bash
# Install serverless-offline
npm install --save-dev serverless-offline

# Run locally
serverless offline start

# Invoke function locally
serverless invoke local -f createUser -d '{"body":"{\"name\":\"John\"}"}'
```

### AWS SAM (Serverless Application Model)

AWS-specific serverless framework.

### template.yaml

```yaml
AWSTemplateFormatVersion: '2010-09-09'
Transform: AWS::Serverless-2016-10-31

Globals:
  Function:
    Timeout: 30
    Runtime: python3.11
    Environment:
      Variables:
        TABLE_NAME: !Ref UsersTable

Resources:
  ApiFunction:
    Type: AWS::Serverless::Function
    Properties:
      CodeUri: src/
      Handler: app.lambda_handler
      Events:
        GetUsers:
          Type: Api
          Properties:
            Path: /users
            Method: get
        CreateUser:
          Type: Api
          Properties:
            Path: /users
            Method: post
      Policies:
        - DynamoDBCrudPolicy:
            TableName: !Ref UsersTable
  
  ProcessorFunction:
    Type: AWS::Serverless::Function
    Properties:
      CodeUri: src/
      Handler: processor.handler
      Events:
        SQSEvent:
          Type: SQS
          Properties:
            Queue: !GetAtt ProcessQueue.Arn
            BatchSize: 10
  
  UsersTable:
    Type: AWS::DynamoDB::Table
    Properties:
      BillingMode: PAY_PER_REQUEST
      AttributeDefinitions:
        - AttributeName: userId
          AttributeType: S
      KeySchema:
        - AttributeName: userId
          KeyType: HASH
  
  ProcessQueue:
    Type: AWS::SQS::Queue

Outputs:
  ApiUrl:
    Description: "API Gateway endpoint URL"
    Value: !Sub "https://${ServerlessRestApi}.execute-api.${AWS::Region}.amazonaws.com/Prod/"
```

### SAM CLI Commands

```bash
# Initialize new project
sam init --runtime python3.11 --name my-app

# Build application
sam build

# Test locally
sam local start-api
sam local invoke ApiFunction -e events/event.json

# Deploy
sam deploy --guided

# View logs
sam logs -n ApiFunction --tail

# Delete stack
sam delete
```

### Terraform for Serverless

Infrastructure as Code for serverless applications.

### main.tf

```hcl
# AWS Lambda with Terraform

provider "aws" {
  region = "us-east-1"
}

# Archive Python code
data "archive_file" "lambda" {
  type        = "zip"
  source_file = "lambda_function.py"
  output_path = "lambda_function.zip"
}

# Lambda function
resource "aws_lambda_function" "api" {
  filename         = data.archive_file.lambda.output_path
  function_name    = "my-api-function"
  role            = aws_iam_role.lambda.arn
  handler         = "lambda_function.handler"
  source_code_hash = data.archive_file.lambda.output_base64sha256
  runtime         = "python3.11"
  timeout         = 30
  memory_size     = 256
  
  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.users.name
    }
  }
}

# IAM role for Lambda
resource "aws_iam_role" "lambda" {
  name = "lambda_execution_role"
  
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "lambda.amazonaws.com"
      }
    }]
  })
}

# Attach policies
resource "aws_iam_role_policy_attachment" "lambda_basic" {
  role       = aws_iam_role.lambda.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

# DynamoDB table
resource "aws_dynamodb_table" "users" {
  name           = "users"
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "userId"
  
  attribute {
    name = "userId"
    type = "S"
  }
}

# API Gateway
resource "aws_apigatewayv2_api" "api" {
  name          = "my-api"
  protocol_type = "HTTP"
}

resource "aws_apigatewayv2_integration" "lambda" {
  api_id           = aws_apigatewayv2_api.api.id
  integration_type = "AWS_PROXY"
  integration_uri  = aws_lambda_function.api.invoke_arn
}

resource "aws_apigatewayv2_route" "get_users" {
  api_id    = aws_apigatewayv2_api.api.id
  route_key = "GET /users"
  target    = "integrations/${aws_apigatewayv2_integration.lambda.id}"
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.api.id
  name        = "$default"
  auto_deploy = true
}

# Lambda permission for API Gateway
resource "aws_lambda_permission" "api_gw" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.api.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.api.execution_arn}/*/*"
}

output "api_url" {
  value = aws_apigatewayv2_stage.default.invoke_url
}
```

### Pulumi

Modern IaC with programming languages.

### TypeScript Example

```typescript
import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

// Create Lambda function
const lambdaRole = new aws.iam.Role("lambdaRole", {
    assumeRolePolicy: JSON.stringify({
        Version: "2012-10-17",
        Statement: [{
            Action: "sts:AssumeRole",
            Effect: "Allow",
            Principal: {
                Service: "lambda.amazonaws.com",
            },
        }],
    }),
});

new aws.iam.RolePolicyAttachment("lambdaRoleAttach", {
    role: lambdaRole,
    policyArn: aws.iam.ManagedPolicy.AWSLambdaBasicExecutionRole,
});

const lambda = new aws.lambda.Function("myFunction", {
    code: new pulumi.asset.FileArchive("./app"),
    runtime: aws.lambda.Runtime.NodeJS18dX,
    role: lambdaRole.arn,
    handler: "index.handler",
    environment: {
        variables: {
            TABLE_NAME: dynamoTable.name,
        },
    },
});

// DynamoDB table
const dynamoTable = new aws.dynamodb.Table("usersTable", {
    attributes: [{
        name: "userId",
        type: "S",
    }],
    hashKey: "userId",
    billingMode: "PAY_PER_REQUEST",
});

// API Gateway
const api = new aws.apigatewayv2.Api("httpApi", {
    protocolType: "HTTP",
});

const integration = new aws.apigatewayv2.Integration("lambdaIntegration", {
    apiId: api.id,
    integrationType: "AWS_PROXY",
    integrationUri: lambda.arn,
});

const route = new aws.apigatewayv2.Route("getRoute", {
    apiId: api.id,
    routeKey: "GET /users",
    target: pulumi.interpolate`integrations/${integration.id}`,
});

const stage = new aws.apigatewayv2.Stage("defaultStage", {
    apiId: api.id,
    name: "$default",
    autoDeploy: true,
});

const permission = new aws.lambda.Permission("apiPermission", {
    action: "lambda:InvokeFunction",
    function: lambda.name,
    principal: "apigateway.amazonaws.com",
    sourceArn: pulumi.interpolate`${api.executionArn}/*/*`,
});

export const url = stage.invokeUrl;
```

### Serverless Testing Tools

### LocalStack

Local AWS cloud stack for testing.

```bash
# Install LocalStack
pip install localstack

# Start LocalStack
localstack start

# Or with Docker
docker run -d \
  --name localstack \
  -p 4566:4566 \
  -p 4571:4571 \
  localstack/localstack

# Configure AWS CLI for LocalStack
aws --endpoint-url=http://localhost:4566 s3 mb s3://test-bucket

# Test Lambda locally
aws --endpoint-url=http://localhost:4566 lambda create-function \
  --function-name test-function \
  --runtime python3.11 \
  --role arn:aws:iam::000000000000:role/lambda-role \
  --handler index.handler \
  --zip-file fileb://function.zip
```

### Serverless Testing Framework

```javascript
// tests/handler.test.js
const { handler } = require('../handler');

describe('Lambda Handler', () => {
  test('should return 200', async () => {
    const event = {
      httpMethod: 'GET',
      path: '/users',
      queryStringParameters: { id: '123' }
    };
    
    const result = await handler(event);
    
    expect(result.statusCode).toBe(200);
    expect(JSON.parse(result.body)).toHaveProperty('userId');
  });
  
  test('should handle errors', async () => {
    const event = {
      httpMethod: 'GET',
      path: '/users',
      queryStringParameters: {}
    };
    
    const result = await handler(event);
    
    expect(result.statusCode).toBe(400);
  });
});
```

### Multi-Cloud Deployment

### Serverless Framework Multi-Cloud

```yaml
# serverless.yml
service: multi-cloud-app

provider:
  name: ${opt:provider, 'aws'}
  runtime: nodejs18.x

functions:
  hello:
    handler: handler.hello
    events:
      - http:
          path: hello
          method: get
```

```bash
# Deploy to AWS
serverless deploy --provider aws

# Deploy to Azure
serverless deploy --provider azure

# Deploy to GCP
serverless deploy --provider google
```

### Serverless Monitoring

### Serverless Dashboard

```yaml
# serverless.yml
org: myorg
app: myapp
service: my-service

provider:
  name: aws
  runtime: nodejs18.x
  
custom:
  alerts:
    stages:
      - production
    topics:
      alarm:
        topic: ${self:service}-${self:provider.stage}-alerts
    alarms:
      - functionErrors
      - functionThrottles
      - functionDuration
```

### Lumigo

```javascript
const lumigo = require('@lumigo/tracer');

// Wrap handler
exports.handler = lumigo.trace(async (event) => {
  // Your code
  return {
    statusCode: 200,
    body: JSON.stringify({ message: 'Success' })
  };
});
```

### Best Practices

1. **Use framework for multi-function apps**: Serverless Framework or SAM
2. **Version control everything**: Including infrastructure code
3. **Implement CI/CD**: Automated testing and deployment
4. **Use environment variables**: For configuration
5. **Test locally first**: Before deploying to cloud
6. **Monitor and alert**: Track errors and performance
7. **Optimize cold starts**: Bundle size, memory allocation
8. **Implement proper error handling**: Retry logic, dead letter queues
9. **Use IAM properly**: Least privilege principle
10. **Document your architecture**: Keep README updated

Serverless frameworks eliminate boilerplate and enable rapid development of cloud-native applications with infrastructure as code, making serverless deployments consistent and repeatable.

---

## Serverless Best Practices and Patterns

# Serverless Best Practices and Patterns

### Overview

Serverless architectures require different approaches to design, development, and operations compared to traditional applications. This lesson explores proven patterns and best practices for building production-ready serverless applications.

### Core Design Patterns

### 1. Function Composition Patterns

**Chain Pattern**
```javascript
// AWS Lambda - Sequential processing
exports.handler = async (event) => {
  const step1Result = await processStep1(event);
  const step2Result = await processStep2(step1Result);
  const step3Result = await processStep3(step2Result);
  return step3Result;
};
```

**Fan-out/Fan-in Pattern**
```python
# AWS Lambda with SNS/SQS
import boto3
import json

sns = boto3.client('sns')
sqs = boto3.client('sqs')

def fan_out_handler(event, context):
    """Distribute work to multiple functions"""
    tasks = event['tasks']
    for task in tasks:
        sns.publish(
            TopicArn='arn:aws:sns:region:account:task-topic',
            Message=json.dumps(task)
        )
    return {'taskCount': len(tasks)}

def fan_in_handler(event, context):
    """Aggregate results from multiple workers"""
    results = []
    for record in event['Records']:
        result = json.loads(record['body'])
        results.append(result)
    
    # Aggregate logic
    final_result = aggregate_results(results)
    return final_result
```

### 2. Event-Driven Patterns

**Event Sourcing**
```typescript
// Store events instead of current state
interface Event {
  eventId: string;
  eventType: string;
  timestamp: number;
  data: any;
}

export const handler = async (event: any) => {
  const domainEvent: Event = {
    eventId: generateId(),
    eventType: 'OrderPlaced',
    timestamp: Date.now(),
    data: event.orderData
  };
  
  // Store event
  await dynamoDB.putItem({
    TableName: 'EventStore',
    Item: domainEvent
  });
  
  // Publish for downstream processing
  await eventBridge.putEvents({
    Entries: [{
      Source: 'order.service',
      DetailType: domainEvent.eventType,
      Detail: JSON.stringify(domainEvent)
    }]
  });
};
```

**CQRS (Command Query Responsibility Segregation)**
```python
# Separate read and write models
def command_handler(event, context):
    """Handle write operations"""
    command = event['command']
    
    if command['type'] == 'CreateOrder':
        # Validate and process command
        order = create_order(command['data'])
        
        # Emit event
        emit_event('OrderCreated', order)
        
        return {'orderId': order['id']}

def query_handler(event, context):
    """Handle read operations - optimized read model"""
    query = event['query']
    
    # Read from optimized view
    result = dynamodb.query(
        TableName='OrderReadModel',
        KeyConditionExpression='customerId = :id',
        ExpressionAttributeValues={':id': query['customerId']}
    )
    
    return result['Items']
```

### Cold Start Optimization

### 1. Minimize Package Size

**Python Example**
```python
# requirements.txt - Only include necessary dependencies
boto3  # Usually pre-installed in Lambda
requests==2.28.0

# Use Lambda Layers for common dependencies
# Layer 1: boto3, requests
# Layer 2: Custom utilities
# Function code: Business logic only
```

**Node.js Example**
```json
{
  "dependencies": {
    "aws-sdk": "^2.1234.0",
    "lodash.get": "^4.4.2"
  },
  "devDependencies": {
    "webpack": "^5.0.0",
    "webpack-cli": "^4.0.0"
  }
}
```

```javascript
// webpack.config.js - Bundle and minify
module.exports = {
  entry: './src/index.js',
  target: 'node',
  mode: 'production',
  optimization: {
    minimize: true
  },
  externals: {
    'aws-sdk': 'aws-sdk'  // Don't bundle AWS SDK
  }
};
```

### 2. Keep Functions Warm

**Scheduled Warming**
```yaml
# serverless.yml
functions:
  api:
    handler: handler.main
    events:
      - http: GET /api
      - schedule:
          rate: rate(5 minutes)
          enabled: true
          input:
            warmup: true
```

**Provisioned Concurrency**
```terraform
resource "aws_lambda_function" "api" {
  function_name = "api-function"
  handler       = "index.handler"
  runtime       = "nodejs18.x"
}

resource "aws_lambda_provisioned_concurrency_config" "api" {
  function_name                     = aws_lambda_function.api.function_name
  provisioned_concurrent_executions = 5
  qualifier                         = aws_lambda_function.api.version
}
```

### 3. Lazy Loading

```python
# Load heavy dependencies lazily
import json

# Global scope - loaded once per container
dynamodb = None

def get_dynamodb():
    global dynamodb
    if dynamodb is None:
        import boto3
        dynamodb = boto3.resource('dynamodb')
    return dynamodb

def handler(event, context):
    # Only load DynamoDB if needed
    if event.get('skipDatabase'):
        return {'message': 'Skipped'}
    
    db = get_dynamodb()
    table = db.Table('MyTable')
    # Use table...
```

### Error Handling and Resilience

### 1. Retry Logic

```javascript
// Exponential backoff with jitter
async function retryWithBackoff(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      
      // Exponential backoff with jitter
      const delay = Math.min(1000 * Math.pow(2, i), 10000);
      const jitter = Math.random() * 1000;
      
      await new Promise(resolve => setTimeout(resolve, delay + jitter));
    }
  }
}

exports.handler = async (event) => {
  return await retryWithBackoff(async () => {
    return await externalAPI.call(event.data);
  });
};
```

### 2. Dead Letter Queues (DLQ)

```python
import boto3
import json

sqs = boto3.client('sqs')

def handler(event, context):
    try:
        # Process message
        result = process_message(event)
        return result
    except ValidationError as e:
        # Permanent error - send to DLQ with metadata
        send_to_dlq(event, str(e), 'validation_error')
        return {'status': 'failed', 'reason': 'validation'}
    except Exception as e:
        # Transient error - let Lambda retry
        raise e

def send_to_dlq(original_event, error_message, error_type):
    dlq_message = {
        'originalEvent': original_event,
        'error': error_message,
        'errorType': error_type,
        'timestamp': int(time.time()),
        'functionName': context.function_name
    }
    
    sqs.send_message(
        QueueUrl=os.environ['DLQ_URL'],
        MessageBody=json.dumps(dlq_message)
    )
```

### 3. Circuit Breaker Pattern

```typescript
class CircuitBreaker {
  private failures = 0;
  private lastFailureTime = 0;
  private state: 'CLOSED' | 'OPEN' | 'HALF_OPEN' = 'CLOSED';
  
  constructor(
    private threshold = 5,
    private timeout = 60000,
    private halfOpenTimeout = 30000
  ) {}
  
  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.lastFailureTime > this.timeout) {
        this.state = 'HALF_OPEN';
      } else {
        throw new Error('Circuit breaker is OPEN');
      }
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  private onSuccess() {
    this.failures = 0;
    this.state = 'CLOSED';
  }
  
  private onFailure() {
    this.failures++;
    this.lastFailureTime = Date.now();
    
    if (this.failures >= this.threshold) {
      this.state = 'OPEN';
    }
  }
}

// Usage
const breaker = new CircuitBreaker();

export const handler = async (event: any) => {
  return await breaker.execute(async () => {
    return await callExternalService(event);
  });
};
```

### Security Best Practices

### 1. Least Privilege IAM

```yaml
# serverless.yml
provider:
  name: aws
  runtime: nodejs18.x
  iam:
    role:
      statements:
        - Effect: Allow
          Action:
            - dynamodb:GetItem
            - dynamodb:PutItem
          Resource: 
            - arn:aws:dynamodb:${aws:region}:${aws:accountId}:table/Orders
        - Effect: Allow
          Action:
            - s3:GetObject
          Resource:
            - arn:aws:s3:::my-bucket/*
```

### 2. Secrets Management

```python
import boto3
import json
from functools import lru_cache

secrets_client = boto3.client('secretsmanager')

@lru_cache(maxsize=1)
def get_secret(secret_name):
    """Cache secret to avoid repeated API calls"""
    response = secrets_client.get_secret_value(SecretId=secret_name)
    return json.loads(response['SecretString'])

def handler(event, context):
    # Get cached secret
    db_credentials = get_secret('prod/database/credentials')
    
    # Use credentials
    connection = create_connection(
        host=db_credentials['host'],
        user=db_credentials['username'],
        password=db_credentials['password']
    )
```

### 3. Input Validation

```javascript
const Joi = require('joi');

const schema = Joi.object({
  email: Joi.string().email().required(),
  age: Joi.number().integer().min(0).max(150),
  name: Joi.string().min(1).max(100).required()
});

exports.handler = async (event) => {
  try {
    const body = JSON.parse(event.body);
    
    // Validate input
    const { error, value } = schema.validate(body);
    
    if (error) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'Invalid input',
          details: error.details
        })
      };
    }
    
    // Process validated data
    const result = await processUser(value);
    
    return {
      statusCode: 200,
      body: JSON.stringify(result)
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal server error' })
    };
  }
};
```

### Performance Optimization

### 1. Connection Reuse

```python
import psycopg2
import os

# Initialize connection at module level (outside handler)
conn = None

def get_connection():
    global conn
    if conn is None or conn.closed:
        conn = psycopg2.connect(
            host=os.environ['DB_HOST'],
            database=os.environ['DB_NAME'],
            user=os.environ['DB_USER'],
            password=os.environ['DB_PASSWORD']
        )
    return conn

def handler(event, context):
    # Reuse connection across invocations
    connection = get_connection()
    cursor = connection.cursor()
    
    cursor.execute("SELECT * FROM users WHERE id = %s", (event['userId'],))
    result = cursor.fetchone()
    
    return {'user': result}
```

### 2. Async Processing

```javascript
// Process items in parallel
exports.handler = async (event) => {
  const items = event.items;
  
  // Process all items concurrently
  const results = await Promise.all(
    items.map(item => processItem(item))
  );
  
  return {
    processedCount: results.length,
    results
  };
};

async function processItem(item) {
  // Async processing logic
  const [data1, data2] = await Promise.all([
    fetchFromAPI(item.id),
    fetchFromDatabase(item.id)
  ]);
  
  return combineData(data1, data2);
}
```

### Monitoring and Observability

### 1. Structured Logging

```python
import json
import logging
from datetime import datetime

logger = logging.getLogger()
logger.setLevel(logging.INFO)

def log_event(level, message, **kwargs):
    log_entry = {
        'timestamp': datetime.utcnow().isoformat(),
        'level': level,
        'message': message,
        **kwargs
    }
    logger.info(json.dumps(log_entry))

def handler(event, context):
    log_event('INFO', 'Function invoked', 
              requestId=context.request_id,
              eventType=event.get('eventType'))
    
    try:
        result = process_event(event)
        
        log_event('INFO', 'Processing successful',
                  requestId=context.request_id,
                  duration=context.get_remaining_time_in_millis())
        
        return result
    except Exception as e:
        log_event('ERROR', 'Processing failed',
                  requestId=context.request_id,
                  error=str(e),
                  errorType=type(e).__name__)
        raise
```

### 2. Custom Metrics

```typescript
import { CloudWatch } from 'aws-sdk';

const cloudwatch = new CloudWatch();

async function publishMetric(name: string, value: number, unit: string) {
  await cloudwatch.putMetricData({
    Namespace: 'MyApp/Functions',
    MetricData: [{
      MetricName: name,
      Value: value,
      Unit: unit,
      Timestamp: new Date(),
      Dimensions: [{
        Name: 'Environment',
        Value: process.env.ENVIRONMENT || 'dev'
      }]
    }]
  }).promise();
}

export const handler = async (event: any) => {
  const startTime = Date.now();
  
  try {
    const result = await processEvent(event);
    
    // Publish success metric
    await publishMetric('ProcessingSuccess', 1, 'Count');
    await publishMetric('ProcessingDuration', Date.now() - startTime, 'Milliseconds');
    
    return result;
  } catch (error) {
    await publishMetric('ProcessingErrors', 1, 'Count');
    throw error;
  }
};
```

### Cost Optimization

### 1. Right-Sizing Memory

```python
# Test different memory configurations
# More memory = more CPU = potentially faster execution

# 128 MB: $0.0000002083 per 100ms
# Duration: 500ms, Cost: $0.0010415

# 512 MB: $0.0000008333 per 100ms  
# Duration: 200ms, Cost: $0.0016666

# 1024 MB: $0.0000016667 per 100ms
# Duration: 150ms, Cost: $0.0025000

# Choose 512 MB for best price/performance
```

### 2. Batch Processing

```javascript
// Process records in batches to reduce invocations
exports.handler = async (event) => {
  const records = event.Records;
  const BATCH_SIZE = 25;
  
  for (let i = 0; i < records.length; i += BATCH_SIZE) {
    const batch = records.slice(i, i + BATCH_SIZE);
    await processBatch(batch);
  }
};

async function processBatch(records) {
  // Process multiple records in single DB call
  const items = records.map(r => transformRecord(r));
  
  await dynamoDB.batchWriteItem({
    RequestItems: {
      'MyTable': items.map(item => ({
        PutRequest: { Item: item }
      }))
    }
  }).promise();
}
```

### Key Takeaways

1. **Design Patterns**: Use appropriate patterns (fan-out, event sourcing, CQRS) for your use case
2. **Cold Starts**: Minimize package size, use provisioned concurrency, lazy load dependencies
3. **Error Handling**: Implement retries, DLQs, and circuit breakers
4. **Security**: Apply least privilege, manage secrets properly, validate all inputs
5. **Performance**: Reuse connections, process asynchronously, optimize memory allocation
6. **Observability**: Use structured logging and custom metrics
7. **Cost**: Right-size functions, batch operations, clean up unused resources

### Next Steps

- Explore edge computing and CDN integration
- Learn about serverless frameworks (Serverless Framework, SAM, Terraform)
- Study event-driven architectures in depth

---

## Edge Computing Fundamentals

# Edge Computing Fundamentals

### Overview

Edge computing brings computation and data storage closer to the location where it's needed, reducing latency and bandwidth usage. This paradigm shift is essential for IoT, real-time applications, and content delivery.

### What is Edge Computing?

### Core Concept

**Traditional Cloud Computing**
```
User → Internet → Cloud Data Center → Processing → Response
Latency: 50-200ms+
```

**Edge Computing**
```
User → Nearby Edge Location → Processing → Response
Latency: 1-50ms
```

### Key Characteristics

1. **Proximity**: Computing resources placed near data sources
2. **Low Latency**: Reduced round-trip time
3. **Bandwidth Efficiency**: Less data transmitted to central cloud
4. **Autonomy**: Can operate with intermittent connectivity
5. **Data Privacy**: Sensitive data processed locally

### Edge Computing Architecture

### Three-Tier Model

```
┌─────────────────────────────────┐
│      Cloud Core (Central)       │
│  - Heavy analytics               │
│  - ML model training             │
│  - Long-term storage             │
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│      Edge (Regional)             │
│  - Aggregation                   │
│  - ML inference                  │
│  - Caching                       │
└──────────────┬──────────────────┘
               │
┌──────────────▼──────────────────┐
│      Device (Local)              │
│  - Data collection               │
│  - Basic processing              │
│  - Immediate response            │
└──────────────────────────────────┘
```

### Edge Computing Layers

**Device Layer**
```python
# Raspberry Pi - Edge Device Example
import time
import statistics
from sensor import read_temperature

# Local processing and filtering
temperature_buffer = []
BUFFER_SIZE = 10
THRESHOLD = 75.0

def process_locally():
    temp = read_temperature()
    temperature_buffer.append(temp)
    
    if len(temperature_buffer) >= BUFFER_SIZE:
        avg_temp = statistics.mean(temperature_buffer)
        
        # Only send to edge if threshold exceeded
        if avg_temp > THRESHOLD:
            send_to_edge({'avgTemp': avg_temp, 'alert': True})
        
        temperature_buffer.clear()
    
    return temp

while True:
    process_locally()
    time.sleep(1)
```

**Edge Layer**
```javascript
// Edge Gateway - Aggregation and Processing
const express = require('express');
const app = express();

// In-memory cache for recent data
const deviceDataCache = new Map();

app.post('/sensor-data', (req, res) => {
  const { deviceId, data } = req.body;
  
  // Store in local cache
  updateCache(deviceId, data);
  
  // Aggregate data from multiple devices
  if (shouldAggregate()) {
    const aggregated = aggregateDeviceData();
    
    // Send aggregated data to cloud
    sendToCloud(aggregated);
  }
  
  res.json({ received: true });
});

function shouldAggregate() {
  // Aggregate every 100 readings or every 60 seconds
  return deviceDataCache.size >= 100 || 
         timeSinceLastAggregation() > 60000;
}
```

**Cloud Layer**
```python
# Cloud - Long-term Analysis
from datetime import datetime
import pandas as pd
from ml_model import predict_failures

def analyze_edge_data(aggregated_data):
    """Process data from multiple edge locations"""
    
    # Store in data warehouse
    df = pd.DataFrame(aggregated_data)
    df.to_sql('sensor_readings', db_engine, if_exists='append')
    
    # Run ML models for pattern detection
    predictions = predict_failures(df)
    
    # Update edge configurations based on insights
    if predictions['failure_risk'] > 0.8:
        update_edge_thresholds(
            location=aggregated_data['location'],
            new_threshold=predictions['recommended_threshold']
        )
    
    return predictions
```

### Edge Computing Use Cases

### 1. IoT and Industrial Applications

**Smart Factory Example**
```python
import cv2
import numpy as np
from edge_ml import load_model

# Load model on edge device
defect_detector = load_model('quality_control_model')

def inspect_product(image_path):
    """Real-time quality inspection at edge"""
    
    # Read image from camera
    image = cv2.imread(image_path)
    
    # Run inference locally (no cloud latency)
    result = defect_detector.predict(image)
    
    if result['defect_probability'] > 0.85:
        # Immediate action
        trigger_alarm()
        stop_production_line()
        
        # Log to cloud for analysis
        log_to_cloud({
            'timestamp': datetime.now(),
            'defect_type': result['defect_type'],
            'confidence': result['defect_probability'],
            'image_id': image_path
        })
    
    return result

# Process images from production line camera
while True:
    image = capture_from_camera()
    inspect_product(image)
```

### 2. Autonomous Vehicles

**Edge Processing Pipeline**
```cpp
// C++ - Real-time vehicle processing
class VehicleEdgeProcessor {
private:
    SensorFusion sensorFusion;
    ObjectDetector objectDetector;
    PathPlanner pathPlanner;
    
public:
    void processFrame() {
        // Collect sensor data (LIDAR, cameras, radar)
        auto sensorData = sensorFusion.collectData();
        
        // Detect objects (must be < 50ms)
        auto objects = objectDetector.detect(sensorData);
        
        // Make immediate driving decisions
        auto decision = pathPlanner.plan(objects);
        
        // Execute (cannot wait for cloud)
        executeDecision(decision);
        
        // Send anonymized data to cloud for learning
        if (shouldUploadToCloud()) {
            cloudUploader.sendAsync(sensorData, objects);
        }
    }
    
    bool shouldUploadToCloud() {
        // Only upload interesting scenarios
        return hasUnusualEvent() || 
               isLowBandwidthPeriod() ||
               timeForScheduledUpdate();
    }
};
```

### 3. Smart Retail

**In-Store Analytics**
```java
// Java - Edge analytics in retail
public class RetailEdgeAnalytics {
    private VideoAnalyzer videoAnalyzer;
    private InventoryTracker inventoryTracker;
    
    public void analyzeStoreActivity() {
        // Process video streams locally
        VideoFrame frame = camera.getCurrentFrame();
        
        // Count customers in real-time
        int customerCount = videoAnalyzer.countPeople(frame);
        
        // Detect shelf inventory levels
        InventoryLevel inventory = videoAnalyzer.analyzeShelfStock(frame);
        
        // Immediate alerts for staff
        if (inventory.needsRestocking()) {
            notifyStaff("Aisle " + inventory.getAisle() + " needs restocking");
        }
        
        // Heat map analysis
        HeatMap heatMap = videoAnalyzer.generateHeatMap(frame);
        
        // Send summary to cloud (not raw video)
        cloudService.sendSummary(new StoreSummary(
            customerCount,
            inventory,
            heatMap.getHotSpots()
        ));
    }
}
```

### 4. Content Delivery and Gaming

**Edge CDN with Dynamic Content**
```javascript
// Node.js - Edge compute for personalization
addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  const url = new URL(request.url);
  
  // Parse user context from request
  const userContext = {
    country: request.cf.country,
    device: request.headers.get('User-Agent'),
    preferences: parseCooki(request.headers.get('Cookie'))
  };
  
  // Generate personalized content at edge
  if (url.pathname === '/api/recommendations') {
    const recommendations = await generateRecommendations(userContext);
    
    return new Response(JSON.stringify(recommendations), {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'private, max-age=60'
      }
    });
  }
  
  // Serve static content from edge cache
  const cachedResponse = await caches.default.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }
  
  // Fetch from origin if not cached
  const response = await fetch(request);
  
  // Cache at edge for future requests
  event.waitUntil(
    caches.default.put(request, response.clone())
  );
  
  return response;
}
```

### Edge Computing Technologies

### 1. Edge Devices

**Hardware Options**
```
Raspberry Pi 4
├── CPU: Quad-core ARM Cortex-A72
├── RAM: 2-8 GB
├── Use: IoT gateways, sensors
└── Cost: $35-$75

NVIDIA Jetson Nano
├── GPU: 128-core Maxwell
├── RAM: 4 GB
├── Use: AI inference, computer vision
└── Cost: $99

Intel NUC
├── CPU: Intel Core i3/i5/i7
├── RAM: Up to 64 GB
├── Use: Edge servers, gateways
└── Cost: $300-$1000
```

### 2. Edge Platforms

**AWS IoT Greengrass**
```python
# AWS IoT Greengrass Lambda function
import greengrasssdk
import json

# Create client for local communication
client = greengrasssdk.client('iot-data')

def lambda_handler(event, context):
    """Runs at the edge on Greengrass Core"""
    
    # Process data locally
    processed = process_sensor_data(event)
    
    # Publish to local MQTT broker (no internet needed)
    client.publish(
        topic='local/processed',
        payload=json.dumps(processed)
    )
    
    # Optionally sync to cloud when connected
    if should_sync_to_cloud(processed):
        client.publish(
            topic='cloud/analytics',
            payload=json.dumps(processed)
        )
    
    return processed
```

**Azure IoT Edge**
```csharp
// C# - Azure IoT Edge Module
using Microsoft.Azure.Devices.Client;
using Microsoft.Azure.Devices.Shared;

public class EdgeModule
{
    private ModuleClient moduleClient;
    
    public async Task InitAsync()
    {
        // Connect to IoT Edge runtime
        moduleClient = await ModuleClient.CreateFromEnvironmentAsync();
        
        // Register handler for input messages
        await moduleClient.SetInputMessageHandlerAsync(
            "input1", 
            ProcessMessageAsync, 
            moduleClient);
    }
    
    private async Task<MessageResponse> ProcessMessageAsync(
        Message message, 
        object userContext)
    {
        byte[] messageBytes = message.GetBytes();
        string data = Encoding.UTF8.GetString(messageBytes);
        
        // Process at edge
        var result = ProcessData(data);
        
        // Send to next module or cloud
        if (result.ShouldForward)
        {
            var outputMessage = new Message(
                Encoding.UTF8.GetBytes(result.Data));
            
            await moduleClient.SendEventAsync("output1", outputMessage);
        }
        
        return MessageResponse.Completed;
    }
}
```

### Edge Computing Challenges

### 1. Resource Constraints

```python
# Managing limited resources at edge
import psutil
import gc

class ResourceManager:
    def __init__(self, memory_threshold=0.8, cpu_threshold=0.9):
        self.memory_threshold = memory_threshold
        self.cpu_threshold = cpu_threshold
    
    def check_resources(self):
        """Monitor resource usage"""
        memory_percent = psutil.virtual_memory().percent / 100
        cpu_percent = psutil.cpu_percent(interval=1) / 100
        
        return {
            'memory_available': memory_percent < self.memory_threshold,
            'cpu_available': cpu_percent < self.cpu_threshold
        }
    
    def process_with_throttling(self, data_queue):
        """Process data with resource awareness"""
        while not data_queue.empty():
            resources = self.check_resources()
            
            if not resources['memory_available']:
                # Force garbage collection
                gc.collect()
                continue
            
            if not resources['cpu_available']:
                # Skip this cycle
                time.sleep(0.1)
                continue
            
            # Process next item
            item = data_queue.get()
            process_item(item)
```

### 2. Connectivity and Synchronization

```javascript
// Handling intermittent connectivity
class EdgeDataSync {
  constructor() {
    this.offlineQueue = [];
    this.isOnline = navigator.onLine;
    
    window.addEventListener('online', () => this.handleOnline());
    window.addEventListener('offline', () => this.handleOffline());
  }
  
  async sendData(data) {
    if (this.isOnline) {
      try {
        await this.sendToCloud(data);
      } catch (error) {
        // Queue for later if send fails
        this.offlineQueue.push(data);
      }
    } else {
      // Store locally
      this.offlineQueue.push(data);
      await this.saveToLocalDB(data);
    }
  }
  
  async handleOnline() {
    this.isOnline = true;
    console.log('Connection restored, syncing queued data...');
    
    // Sync queued data
    while (this.offlineQueue.length > 0) {
      const data = this.offlineQueue.shift();
      try {
        await this.sendToCloud(data);
      } catch (error) {
        // Re-queue if still failing
        this.offlineQueue.unshift(data);
        break;
      }
    }
  }
  
  handleOffline() {
    this.isOnline = false;
    console.log('Connection lost, entering offline mode');
  }
}
```

### 3. Security at the Edge

```python
# Securing edge devices
from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2

class EdgeSecurity:
    def __init__(self):
        self.encryption_key = self.load_or_generate_key()
        self.cipher = Fernet(self.encryption_key)
    
    def encrypt_data(self, data):
        """Encrypt sensitive data before storage/transmission"""
        return self.cipher.encrypt(data.encode())
    
    def decrypt_data(self, encrypted_data):
        """Decrypt received data"""
        return self.cipher.decrypt(encrypted_data).decode()
    
    def validate_device(self, device_id, signature):
        """Ensure only authorized devices communicate"""
        expected_signature = self.generate_signature(device_id)
        return signature == expected_signature
    
    def secure_boot_check(self):
        """Verify device integrity on startup"""
        # Check firmware hash
        current_hash = self.calculate_firmware_hash()
        expected_hash = self.get_expected_hash()
        
        if current_hash != expected_hash:
            raise SecurityError("Firmware integrity check failed")
```

### Key Takeaways

1. **Edge computing reduces latency** by processing data near its source
2. **Three-tier architecture**: Device → Edge → Cloud for optimal data flow
3. **Use cases include IoT, autonomous vehicles, retail, and content delivery**
4. **Key challenges**: Resource constraints, connectivity, security
5. **Major platforms**: AWS Greengrass, Azure IoT Edge, Google Cloud IoT
6. **Benefits**: Lower latency, reduced bandwidth, improved privacy, offline capability

### Next Steps

- Explore specific edge computing platforms and CDNs
- Learn about edge AI and machine learning inference
- Study edge security best practices

---

## Edge Computing Platforms and CDN

# Edge Computing Platforms and CDN

### Overview

Content Delivery Networks (CDNs) and edge platforms enable global distribution of content and compute capabilities. This lesson explores major platforms and how to leverage them for performance and scalability.

### Content Delivery Networks (CDN)

### CDN Architecture

```
┌──────────────────────────────────────────┐
│         Origin Server (Cloud)            │
│  - Source of truth                       │
│  - Dynamic content generation            │
└───────────────┬──────────────────────────┘
                │
        ┌───────┴────────┐
        │                │
┌───────▼──────┐  ┌──────▼────────┐
│  Edge POP    │  │   Edge POP    │
│  (US East)   │  │   (EU West)   │
└───────┬──────┘  └──────┬────────┘
        │                │
   ┌────┴────┐      ┌────┴────┐
   │ Users   │      │ Users   │
   └─────────┘      └─────────┘
```

### How CDNs Work

1. **Request Routing**: DNS directs users to nearest edge
2. **Cache Check**: Edge checks for cached content
3. **Cache Hit**: Serve directly from edge (fast)
4. **Cache Miss**: Fetch from origin, cache, then serve
5. **Cache Invalidation**: Remove/update stale content

### Major CDN Platforms

### 1. CloudFlare

**Basic Setup**
```javascript
// Cloudflare Workers - Edge compute
addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  // Get user location from Cloudflare
  const country = request.cf.country;
  const city = request.cf.city;
  
  // Customize response based on location
  const content = await generateLocalizedContent(country);
  
  // Add custom headers
  return new Response(content, {
    headers: {
      'Content-Type': 'text/html',
      'X-Edge-Location': city,
      'Cache-Control': 'public, max-age=3600'
    }
  });
}

async function generateLocalizedContent(country) {
  // Fetch from KV store (edge storage)
  const template = await CONTENT_STORE.get(`template_${country}`);
  return template || await CONTENT_STORE.get('template_default');
}
```

**Advanced Caching**
```javascript
// Cloudflare Cache API
addEventListener('fetch', event => {
  event.respondWith(handleCaching(event.request));
});

async function handleCaching(request) {
  const cache = caches.default;
  const cacheKey = new Request(request.url, request);
  
  // Check cache first
  let response = await cache.match(cacheKey);
  
  if (!response) {
    // Cache miss - fetch from origin
    response = await fetch(request);
    
    // Custom cache rules
    if (response.ok && shouldCache(request, response)) {
      // Clone before caching (response body can only be read once)
      response = new Response(response.body, response);
      
      // Add cache headers
      response.headers.set('Cache-Control', 'public, max-age=86400');
      response.headers.set('X-Cache-Status', 'MISS');
      
      // Store in cache
      event.waitUntil(cache.put(cacheKey, response.clone()));
    }
  } else {
    response.headers.set('X-Cache-Status', 'HIT');
  }
  
  return response;
}

function shouldCache(request, response) {
  // Don't cache errors
  if (!response.ok) return false;
  
  // Don't cache POST requests
  if (request.method !== 'GET') return false;
  
  // Check content type
  const contentType = response.headers.get('Content-Type');
  const cacheableTypes = ['text/html', 'application/json', 'text/css'];
  
  return cacheableTypes.some(type => contentType?.includes(type));
}
```

**Edge KV Storage**
```javascript
// Workers KV - Distributed key-value storage
addEventListener('fetch', event => {
  event.respondWith(handleKV(event.request));
});

async function handleKV(request) {
  const url = new URL(request.url);
  
  if (url.pathname.startsWith('/api/config')) {
    // Read from KV (replicated globally)
    const config = await CONFIG_KV.get('app_config', { type: 'json' });
    
    return new Response(JSON.stringify(config), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
  
  if (url.pathname === '/api/counter') {
    // Atomic increment with metadata
    const count = await ANALYTICS_KV.get('page_views');
    const newCount = (parseInt(count) || 0) + 1;
    
    await ANALYTICS_KV.put('page_views', newCount.toString(), {
      metadata: { lastUpdated: new Date().toISOString() }
    });
    
    return new Response(JSON.stringify({ count: newCount }));
  }
}
```

### 2. AWS CloudFront and Lambda@Edge

**CloudFront Distribution**
```yaml
# CloudFormation template
AWSTemplateFormatVersion: '2010-09-09'
Resources:
  MyDistribution:
    Type: AWS::CloudFront::Distribution
    Properties:
      DistributionConfig:
        Enabled: true
        Origins:
          - Id: MyS3Origin
            DomainName: my-bucket.s3.amazonaws.com
            S3OriginConfig:
              OriginAccessIdentity: !Sub 'origin-access-identity/cloudfront/${OAI}'
        DefaultCacheBehavior:
          TargetOriginId: MyS3Origin
          ViewerProtocolPolicy: redirect-to-https
          CachePolicyId: 658327ea-f89d-4fab-a63d-7e88639e58f6 # Managed-CachingOptimized
          LambdaFunctionAssociations:
            - EventType: viewer-request
              LambdaFunctionARN: !Ref ViewerRequestFunction.Version
            - EventType: origin-response
              LambdaFunctionARN: !Ref OriginResponseFunction.Version
```

**Lambda@Edge Functions**
```javascript
// Viewer Request - Run before checking cache
exports.handler = async (event) => {
  const request = event.Records[0].cf.request;
  const headers = request.headers;
  
  // A/B Testing at edge
  const abTest = Math.random() < 0.5 ? 'A' : 'B';
  headers['x-ab-test'] = [{ key: 'X-AB-Test', value: abTest }];
  
  // Modify URI based on device type
  const userAgent = headers['user-agent'][0].value;
  if (isMobileDevice(userAgent)) {
    request.uri = request.uri.replace(/^\//, '/mobile/');
  }
  
  // Add authentication check
  const auth = headers['authorization'];
  if (!auth || !validateToken(auth[0].value)) {
    return {
      status: '401',
      statusDescription: 'Unauthorized',
      headers: {
        'www-authenticate': [{ key: 'WWW-Authenticate', value: 'Bearer' }]
      }
    };
  }
  
  return request;
};

// Origin Response - Modify response from origin
exports.originResponseHandler = async (event) => {
  const response = event.Records[0].cf.response;
  const headers = response.headers;
  
  // Add security headers
  headers['strict-transport-security'] = [{
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains'
  }];
  
  headers['x-content-type-options'] = [{
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  }];
  
  headers['x-frame-options'] = [{
    key: 'X-Frame-Options',
    value: 'DENY'
  }];
  
  // Add custom cache control
  if (response.status === '200') {
    headers['cache-control'] = [{
      key: 'Cache-Control',
      value: 'public, max-age=86400, s-maxage=31536000'
    }];
  }
  
  return response;
};
```

**CloudFront Functions (Lightweight)**
```javascript
// CloudFront Function - Even lower latency than Lambda@Edge
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  
  // Redirect old URLs
  if (uri.startsWith('/old-path/')) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        'location': { value: uri.replace('/old-path/', '/new-path/') }
      }
    };
  }
  
  // Add index.html to directory requests
  if (uri.endsWith('/')) {
    request.uri += 'index.html';
  }
  
  // Normalize URLs (remove trailing slashes)
  else if (uri.includes('.') === false && uri.endsWith('/') === false) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        'location': { value: uri + '/' }
      }
    };
  }
  
  return request;
}
```

### 3. Azure CDN and Front Door

**Azure Front Door Configuration**
```json
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "resources": [
    {
      "type": "Microsoft.Network/frontDoors",
      "apiVersion": "2020-05-01",
      "name": "myFrontDoor",
      "location": "global",
      "properties": {
        "enabledState": "Enabled",
        "routingRules": [
          {
            "name": "routingRule1",
            "properties": {
              "frontendEndpoints": [
                { "id": "[resourceId('frontendEndpoints', 'frontendEndpoint1')]" }
              ],
              "acceptedProtocols": ["Https"],
              "patternsToMatch": ["/*"],
              "routeConfiguration": {
                "@odata.type": "#Microsoft.Azure.FrontDoor.Models.FrontdoorForwardingConfiguration",
                "forwardingProtocol": "HttpsOnly",
                "backendPool": {
                  "id": "[resourceId('backendPools', 'backendPool1')]"
                }
              }
            }
          }
        ],
        "backendPools": [
          {
            "name": "backendPool1",
            "properties": {
              "backends": [
                {
                  "address": "myapp.azurewebsites.net",
                  "httpPort": 80,
                  "httpsPort": 443,
                  "priority": 1,
                  "weight": 100
                }
              ],
              "loadBalancingSettings": {
                "id": "[resourceId('loadBalancingSettings', 'loadBalancingSettings1')]"
              },
              "healthProbeSettings": {
                "id": "[resourceId('healthProbeSettings', 'healthProbeSettings1')]"
              }
            }
          }
        ]
      }
    }
  ]
}
```

**Azure CDN Rules Engine**
```javascript
// Azure CDN Standard Rules
const rules = {
  "rules": [
    {
      "name": "EnforceHTTPS",
      "order": 1,
      "conditions": [
        {
          "name": "RequestScheme",
          "parameters": {
            "operator": "Equal",
            "matchValues": ["HTTP"]
          }
        }
      ],
      "actions": [
        {
          "name": "UrlRedirect",
          "parameters": {
            "redirectType": "Moved",
            "destinationProtocol": "Https"
          }
        }
      ]
    },
    {
      "name": "CacheStaticAssets",
      "order": 2,
      "conditions": [
        {
          "name": "UrlFileExtension",
          "parameters": {
            "operator": "Contains",
            "matchValues": ["jpg", "png", "css", "js"]
          }
        }
      ],
      "actions": [
        {
          "name": "CacheExpiration",
          "parameters": {
            "cacheBehavior": "SetIfMissing",
            "cacheType": "All",
            "cacheDuration": "7.00:00:00"
          }
        }
      ]
    }
  ]
};
```

### 4. Google Cloud CDN

**Cloud CDN with Load Balancer**
```python
# Python - Configure Cloud CDN
from google.cloud import compute_v1

def setup_cloud_cdn():
    backend_services_client = compute_v1.BackendServicesClient()
    
    # Create backend service with CDN enabled
    backend_service = compute_v1.BackendService(
        name="my-backend-service",
        backends=[
            compute_v1.Backend(
                group="instance-group-url",
                balancing_mode="UTILIZATION",
                max_utilization=0.8
            )
        ],
        enable_cdn=True,
        cdn_policy=compute_v1.BackendServiceCdnPolicy(
            cache_mode="CACHE_ALL_STATIC",
            default_ttl=3600,
            max_ttl=86400,
            client_ttl=3600,
            negative_caching=True,
            cache_key_policy=compute_v1.CacheKeyPolicy(
                include_host=True,
                include_protocol=True,
                include_query_string=True,
                query_string_whitelist=["lang", "format"]
            )
        )
    )
    
    operation = backend_services_client.insert(
        project="my-project",
        backend_service_resource=backend_service
    )
    
    return operation
```

**Cloud CDN Cache Control**
```python
# Flask application with Cloud CDN
from flask import Flask, make_response
import datetime

app = Flask(__name__)

@app.route('/static-content')
def static_content():
    """Cacheable static content"""
    response = make_response(render_template('static.html'))
    
    # Cache for 1 hour at CDN, 10 minutes at browser
    response.headers['Cache-Control'] = 'public, max-age=600, s-maxage=3600'
    
    # Add ETag for validation
    etag = generate_etag(content)
    response.headers['ETag'] = etag
    
    return response

@app.route('/dynamic-content')
def dynamic_content():
    """Per-user dynamic content"""
    response = make_response(render_user_content())
    
    # Don't cache at CDN, but allow browser cache
    response.headers['Cache-Control'] = 'private, max-age=300'
    response.headers['Vary'] = 'Cookie'
    
    return response

@app.route('/api/data')
def api_data():
    """API with custom cache key"""
    user_tier = request.args.get('tier', 'free')
    
    data = get_data_for_tier(user_tier)
    response = make_response(jsonify(data))
    
    # Cache per tier
    response.headers['Cache-Control'] = 'public, max-age=300'
    response.headers['Vary'] = 'Accept-Encoding'
    response.headers['X-Cache-Key'] = f'tier-{user_tier}'
    
    return response
```

### Edge Computing Platforms

### 1. Fastly Compute@Edge

**Rust-based Edge Compute**
```rust
// Fastly Compute@Edge using Rust
use fastly::http::{header, Method, StatusCode};
use fastly::{Error, Request, Response};

#[fastly::main]
fn main(req: Request) -> Result<Response, Error> {
    // Route based on path
    match req.get_path() {
        "/api/hello" => handle_hello(req),
        "/api/proxy" => handle_proxy(req),
        _ => Ok(Response::from_status(StatusCode::NOT_FOUND)),
    }
}

fn handle_hello(req: Request) -> Result<Response, Error> {
    // Get client IP from Fastly headers
    let client_ip = req
        .get_header_str("Fastly-Client-IP")
        .unwrap_or("unknown");
    
    // Get geolocation data
    let geo = req.get_geo_info().unwrap();
    
    let body = format!(
        "Hello from edge! IP: {}, Country: {}",
        client_ip, geo.country_code()
    );
    
    Ok(Response::from_body(body)
        .with_status(StatusCode::OK)
        .with_header(header::CONTENT_TYPE, "text/plain"))
}

fn handle_proxy(mut req: Request) -> Result<Response, Error> {
    // Modify request before forwarding
    req.set_header("X-Edge-Processed", "true");
    
    // Send to backend
    let mut beresp = req.send("backend")?;
    
    // Modify response
    beresp.set_header("X-Served-By", "Fastly-Edge");
    beresp.set_header("Cache-Control", "public, max-age=3600");
    
    Ok(beresp)
}
```

### 2. Vercel Edge Functions

**Next.js Edge Runtime**
```typescript
// Next.js Edge Function
import { NextRequest, NextResponse } from 'next/server';

export const config = {
  runtime: 'edge',
};

export default async function handler(req: NextRequest) {
  const { geo, ip } = req;
  
  // Personalize based on location
  const greeting = getGreeting(geo?.country);
  
  // A/B testing at edge
  const variant = selectVariant(ip);
  
  // Rewrite to different page based on variant
  if (variant === 'B') {
    return NextResponse.rewrite(new URL('/variant-b', req.url));
  }
  
  return NextResponse.json({
    greeting,
    variant,
    country: geo?.country,
    city: geo?.city,
  });
}

function getGreeting(country?: string): string {
  const greetings: Record<string, string> = {
    'US': 'Hello',
    'ES': 'Hola',
    'FR': 'Bonjour',
    'DE': 'Guten Tag',
  };
  
  return greetings[country || 'US'] || 'Hello';
}

function selectVariant(ip?: string): 'A' | 'B' {
  // Consistent variant based on IP hash
  const hash = simpleHash(ip || '');
  return hash % 2 === 0 ? 'A' : 'B';
}
```

**Edge Middleware**
```typescript
// middleware.ts - Runs on all requests
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Authentication check at edge
  const token = request.cookies.get('auth_token');
  
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  // Add security headers
  const response = NextResponse.next();
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Rate limiting (simplified)
  const ip = request.ip || 'unknown';
  if (isRateLimited(ip)) {
    return new NextResponse('Too Many Requests', { status: 429 });
  }
  
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
```

### Cache Strategies and Optimization

### 1. Cache Invalidation

```python
# Python - Invalidate CloudFront cache
import boto3
import time

cloudfront = boto3.client('cloudfront')

def invalidate_cache(distribution_id, paths):
    """Invalidate specific paths in CloudFront"""
    
    invalidation = cloudfront.create_invalidation(
        DistributionId=distribution_id,
        InvalidationBatch={
            'Paths': {
                'Quantity': len(paths),
                'Items': paths
            },
            'CallerReference': str(time.time())
        }
    )
    
    return invalidation

# Invalidate on deployment
invalidate_cache(
    'E1234EXAMPLE',
    ['/index.html', '/static/css/*', '/static/js/*']
)
```

### 2. Stale-While-Revalidate

```javascript
// Serve stale content while updating cache
addEventListener('fetch', event => {
  event.respondWith(staleWhileRevalidate(event.request));
});

async function staleWhileRevalidate(request) {
  const cache = await caches.open('v1');
  const cachedResponse = await cache.match(request);
  
  // Fetch fresh version in background
  const fetchPromise = fetch(request).then(response => {
    cache.put(request, response.clone());
    return response;
  });
  
  // Return cached version immediately if available
  return cachedResponse || fetchPromise;
}
```

### Key Takeaways

1. **CDNs cache content globally** for faster delivery
2. **Edge compute** enables processing closer to users
3. **Major platforms**: CloudFlare, AWS CloudFront, Azure Front Door, Google Cloud CDN
4. **Use cases**: Static/dynamic content, API acceleration, security, personalization
5. **Cache strategies**: TTL, invalidation, stale-while-revalidate
6. **Edge functions** can modify requests/responses in real-time

### Next Steps

- Implement edge authentication and authorization
- Explore edge databases (CloudFlare D1, Supabase)
- Learn advanced caching patterns

---

## IoT and Cloud Integration

# IoT and Cloud Integration

### Overview

The Internet of Things (IoT) connects billions of devices to the cloud, generating massive amounts of data requiring real-time processing, storage, and analysis. Cloud platforms provide the infrastructure needed to manage IoT at scale.

### IoT Architecture

### Complete IoT Stack

```
┌──────────────────────────────────────────┐
│         Cloud Layer                       │
│  - Data warehousing                      │
│  - ML/AI analytics                       │
│  - Long-term storage                     │
│  - Business intelligence                 │
└──────────────┬───────────────────────────┘
               │
┌──────────────▼───────────────────────────┐
│         Platform Layer                    │
│  - Device management                     │
│  - Rules engine                          │
│  - Stream processing                     │
│  - Device shadows                        │
└──────────────┬───────────────────────────┘
               │
┌──────────────▼───────────────────────────┐
│         Connectivity Layer                │
│  - MQTT, HTTP, CoAP                      │
│  - Security (TLS, certificates)          │
│  - Protocol translation                   │
└──────────────┬───────────────────────────┘
               │
┌──────────────▼───────────────────────────┐
│         Edge Layer                        │
│  - Edge gateways                         │
│  - Local processing                      │
│  - Offline capability                    │
└──────────────┬───────────────────────────┘
               │
┌──────────────▼───────────────────────────┐
│         Device Layer                      │
│  - Sensors                               │
│  - Actuators                             │
│  - Embedded systems                      │
└──────────────────────────────────────────┘
```

### IoT Communication Protocols

### 1. MQTT (Message Queuing Telemetry Transport)

**Python MQTT Client**
```python
import paho.mqtt.client as mqtt
import json
import time

class IoTDevice:
    def __init__(self, device_id, broker, port=1883):
        self.device_id = device_id
        self.client = mqtt.Client(device_id)
        self.broker = broker
        self.port = port
        
        # Set callbacks
        self.client.on_connect = self.on_connect
        self.client.on_message = self.on_message
        self.client.on_disconnect = self.on_disconnect
        
    def on_connect(self, client, userdata, flags, rc):
        print(f"Connected with result code {rc}")
        
        # Subscribe to command topics
        self.client.subscribe(f"devices/{self.device_id}/commands")
        self.client.subscribe(f"devices/{self.device_id}/config")
        
    def on_message(self, client, userdata, msg):
        """Handle incoming messages from cloud"""
        topic = msg.topic
        payload = json.loads(msg.payload.decode())
        
        if 'commands' in topic:
            self.handle_command(payload)
        elif 'config' in topic:
            self.update_config(payload)
    
    def on_disconnect(self, client, userdata, rc):
        print(f"Disconnected with result code {rc}")
        if rc != 0:
            print("Unexpected disconnection. Attempting to reconnect...")
            self.connect()
    
    def connect(self):
        """Connect to MQTT broker"""
        self.client.connect(self.broker, self.port, keepalive=60)
        self.client.loop_start()
    
    def publish_telemetry(self, sensor_data):
        """Publish sensor data to cloud"""
        topic = f"devices/{self.device_id}/telemetry"
        
        payload = {
            'deviceId': self.device_id,
            'timestamp': time.time(),
            'data': sensor_data
        }
        
        # QoS 1 = At least once delivery
        self.client.publish(topic, json.dumps(payload), qos=1)
    
    def handle_command(self, command):
        """Execute commands from cloud"""
        cmd_type = command.get('type')
        
        if cmd_type == 'reboot':
            print("Rebooting device...")
            self.reboot()
        elif cmd_type == 'update_firmware':
            print(f"Updating firmware to {command['version']}")
            self.update_firmware(command['url'])
    
    def update_config(self, config):
        """Update device configuration"""
        print(f"Updating configuration: {config}")
        # Save config and apply changes

# Usage
device = IoTDevice('sensor-001', 'mqtt.example.com')
device.connect()

# Publish sensor readings
while True:
    sensor_data = {
        'temperature': read_temperature(),
        'humidity': read_humidity(),
        'pressure': read_pressure()
    }
    device.publish_telemetry(sensor_data)
    time.sleep(60)  # Send every minute
```

### 2. HTTP/HTTPS REST APIs

**Arduino (ESP32) HTTP Client**
```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

const char* ssid = "YourWiFi";
const char* password = "YourPassword";
const char* serverUrl = "https://iot-api.example.com";
const char* deviceId = "esp32-001";
const char* apiKey = "your-api-key";

void setup() {
  Serial.begin(115200);
  
  // Connect to WiFi
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(1000);
    Serial.println("Connecting to WiFi...");
  }
  Serial.println("Connected to WiFi");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    // Read sensors
    float temperature = readTemperature();
    float humidity = readHumidity();
    
    // Send data to cloud
    sendTelemetry(temperature, humidity);
  }
  
  delay(60000); // Send every 60 seconds
}

void sendTelemetry(float temp, float humidity) {
  HTTPClient http;
  
  // Build endpoint URL
  String url = String(serverUrl) + "/devices/" + deviceId + "/telemetry";
  
  http.begin(url);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("Authorization", String("Bearer ") + apiKey);
  
  // Create JSON payload
  StaticJsonDocument<200> doc;
  doc["deviceId"] = deviceId;
  doc["timestamp"] = millis();
  doc["temperature"] = temp;
  doc["humidity"] = humidity;
  
  String payload;
  serializeJson(doc, payload);
  
  // Send POST request
  int httpCode = http.POST(payload);
  
  if (httpCode > 0) {
    String response = http.getString();
    Serial.println("Response: " + response);
  } else {
    Serial.println("Error: " + String(httpCode));
  }
  
  http.end();
}

float readTemperature() {
  // Read from DHT22 or similar
  return 25.5; // Example value
}

float readHumidity() {
  return 60.0; // Example value
}
```

### 3. CoAP (Constrained Application Protocol)

**MicroPython CoAP Client**
```python
# Lightweight protocol for constrained devices
from coapthon.client.helperclient import HelperClient
import json
import time

class CoAPDevice:
    def __init__(self, server_host, server_port=5683):
        self.client = HelperClient(server=(server_host, server_port))
        self.device_id = 'coap-device-001'
    
    def send_data(self, sensor_data):
        """Send data using CoAP POST"""
        path = f'/devices/{self.device_id}/data'
        
        payload = json.dumps({
            'deviceId': self.device_id,
            'timestamp': time.time(),
            'data': sensor_data
        })
        
        # CoAP POST request
        response = self.client.post(path, payload)
        return response

# Usage for resource-constrained device
device = CoAPDevice('coap.example.com')

while True:
    data = {'temp': 22.5, 'battery': 85}
    device.send_data(data)
    time.sleep(300)  # Every 5 minutes
```

### Device Management

### 1. Device Registration and Provisioning

```python
# Cloud-side device registration
from flask import Flask, request, jsonify
import uuid
import hashlib

app = Flask(__name__)

# In-memory device registry (use database in production)
device_registry = {}

@app.route('/api/devices/register', methods=['POST'])
def register_device():
    """Register a new IoT device"""
    data = request.json
    
    # Validate registration request
    required_fields = ['serialNumber', 'deviceType', 'manufacturerId']
    if not all(field in data for field in required_fields):
        return jsonify({'error': 'Missing required fields'}), 400
    
    # Generate device credentials
    device_id = str(uuid.uuid4())
    api_key = generate_api_key()
    
    # Store device info
    device_registry[device_id] = {
        'deviceId': device_id,
        'serialNumber': data['serialNumber'],
        'deviceType': data['deviceType'],
        'manufacturerId': data['manufacturerId'],
        'apiKey': hash_api_key(api_key),
        'registeredAt': datetime.utcnow(),
        'status': 'active'
    }
    
    # Return credentials to device (send only once!)
    return jsonify({
        'deviceId': device_id,
        'apiKey': api_key,  # Device stores this securely
        'mqttBroker': 'mqtt.example.com',
        'mqttPort': 8883
    }), 201

def generate_api_key():
    """Generate secure API key"""
    return secrets.token_urlsafe(32)

def hash_api_key(api_key):
    """Hash API key for storage"""
    return hashlib.sha256(api_key.encode()).hexdigest()

@app.route('/api/devices/<device_id>', methods=['GET'])
def get_device(device_id):
    """Get device information"""
    if device_id not in device_registry:
        return jsonify({'error': 'Device not found'}), 404
    
    device = device_registry[device_id].copy()
    device.pop('apiKey')  # Don't expose API key
    
    return jsonify(device)

@app.route('/api/devices/<device_id>/deactivate', methods=['POST'])
def deactivate_device(device_id):
    """Deactivate a device"""
    if device_id not in device_registry:
        return jsonify({'error': 'Device not found'}), 404
    
    device_registry[device_id]['status'] = 'inactive'
    device_registry[device_id]['deactivatedAt'] = datetime.utcnow()
    
    return jsonify({'message': 'Device deactivated'})
```

### 2. Device Shadows (Digital Twins)

```javascript
// Device Shadow pattern - maintain device state in cloud
class DeviceShadow {
  constructor(deviceId) {
    this.deviceId = deviceId;
    this.state = {
      reported: {},  // Last known state from device
      desired: {}    // Desired state from application
    };
    this.version = 0;
    this.lastUpdated = null;
  }
  
  updateReported(state) {
    /**
     * Device reports its current state
     */
    this.state.reported = { ...this.state.reported, ...state };
    this.version++;
    this.lastUpdated = new Date();
    
    // Check if device matches desired state
    const delta = this.calculateDelta();
    if (Object.keys(delta).length > 0) {
      // Send delta to device
      this.sendDeltaToDevice(delta);
    }
    
    return this.state;
  }
  
  updateDesired(state) {
    /**
     * Application sets desired state
     */
    this.state.desired = { ...this.state.desired, ...state };
    this.version++;
    this.lastUpdated = new Date();
    
    // Calculate what needs to change
    const delta = this.calculateDelta();
    
    // Notify device of desired changes
    if (Object.keys(delta).length > 0) {
      this.sendDeltaToDevice(delta);
    }
    
    return this.state;
  }
  
  calculateDelta() {
    /**
     * Calculate difference between desired and reported state
     */
    const delta = {};
    
    for (const [key, value] of Object.entries(this.state.desired)) {
      if (this.state.reported[key] !== value) {
        delta[key] = value;
      }
    }
    
    return delta;
  }
  
  sendDeltaToDevice(delta) {
    /**
     * Send state changes to device via MQTT
     */
    const topic = `devices/${this.deviceId}/shadow/update/delta`;
    mqttClient.publish(topic, JSON.stringify(delta));
  }
  
  getState() {
    return {
      state: this.state,
      metadata: {
        version: this.version,
        lastUpdated: this.lastUpdated
      }
    };
  }
}

// Usage example
const thermostatShadow = new DeviceShadow('thermostat-001');

// Device reports current temperature
thermostatShadow.updateReported({
  temperature: 22,
  targetTemperature: 20,
  mode: 'cooling'
});

// User changes target temperature via app
thermostatShadow.updateDesired({
  targetTemperature: 24,
  mode: 'heating'
});

// Device will receive delta: { targetTemperature: 24, mode: 'heating' }
```

### Data Processing Patterns

### 1. Stream Processing

```python
# AWS Kinesis stream processing
import json
import base64
from datetime import datetime

def lambda_handler(event, context):
    """Process IoT data stream in real-time"""
    
    for record in event['Records']:
        # Decode data from Kinesis
        payload = base64.b64decode(record['kinesis']['data'])
        data = json.loads(payload)
        
        # Validate data
        if not validate_telemetry(data):
            log_invalid_data(data)
            continue
        
        # Enrich data
        enriched = enrich_telemetry(data)
        
        # Apply business rules
        alerts = check_rules(enriched)
        
        # Store processed data
        store_telemetry(enriched)
        
        # Send alerts if needed
        for alert in alerts:
            send_alert(alert)
    
    return {'processedRecords': len(event['Records'])}

def validate_telemetry(data):
    """Validate telemetry data"""
    required_fields = ['deviceId', 'timestamp', 'data']
    return all(field in data for field in required_fields)

def enrich_telemetry(data):
    """Add metadata and context"""
    device_info = get_device_info(data['deviceId'])
    
    return {
        **data,
        'deviceType': device_info['type'],
        'location': device_info['location'],
        'processedAt': datetime.utcnow().isoformat()
    }

def check_rules(data):
    """Apply business rules"""
    alerts = []
    
    # Temperature alert
    if data['data'].get('temperature', 0) > 80:
        alerts.append({
            'type': 'HIGH_TEMPERATURE',
            'deviceId': data['deviceId'],
            'value': data['data']['temperature'],
            'severity': 'critical'
        })
    
    # Battery alert
    if data['data'].get('battery', 100) < 20:
        alerts.append({
            'type': 'LOW_BATTERY',
            'deviceId': data['deviceId'],
            'value': data['data']['battery'],
            'severity': 'warning'
        })
    
    return alerts
```

### 2. Time-Series Data Storage

```python
# Store IoT data in time-series database
from influxdb_client import InfluxDBClient, Point
from influxdb_client.client.write_api import SYNCHRONOUS

class IoTDataStore:
    def __init__(self, url, token, org, bucket):
        self.client = InfluxDBClient(url=url, token=token, org=org)
        self.write_api = self.client.write_api(write_options=SYNCHRONOUS)
        self.bucket = bucket
        self.org = org
    
    def write_telemetry(self, device_id, measurements):
        """Write device measurements to InfluxDB"""
        
        points = []
        for metric, value in measurements.items():
            point = Point("telemetry") \
                .tag("deviceId", device_id) \
                .tag("metric", metric) \
                .field("value", value) \
                .time(datetime.utcnow())
            
            points.append(point)
        
        self.write_api.write(bucket=self.bucket, org=self.org, record=points)
    
    def query_device_data(self, device_id, metric, start_time, end_time):
        """Query device data for specific time range"""
        
        query = f'''
            from(bucket: "{self.bucket}")
                |> range(start: {start_time}, stop: {end_time})
                |> filter(fn: (r) => r["_measurement"] == "telemetry")
                |> filter(fn: (r) => r["deviceId"] == "{device_id}")
                |> filter(fn: (r) => r["metric"] == "{metric}")
        '''
        
        query_api = self.client.query_api()
        result = query_api.query(org=self.org, query=query)
        
        values = []
        for table in result:
            for record in table.records:
                values.append({
                    'time': record.get_time(),
                    'value': record.get_value()
                })
        
        return values
    
    def aggregate_data(self, device_id, metric, window='1h'):
        """Aggregate data over time window"""
        
        query = f'''
            from(bucket: "{self.bucket}")
                |> range(start: -24h)
                |> filter(fn: (r) => r["deviceId"] == "{device_id}")
                |> filter(fn: (r) => r["metric"] == "{metric}")
                |> aggregateWindow(every: {window}, fn: mean)
        '''
        
        query_api = self.client.query_api()
        return query_api.query(org=self.org, query=query)

# Usage
db = IoTDataStore(
    url='http://localhost:8086',
    token='my-token',
    org='my-org',
    bucket='iot-data'
)

# Write data
db.write_telemetry('sensor-001', {
    'temperature': 25.5,
    'humidity': 60.2,
    'pressure': 1013.25
})

# Query data
data = db.query_device_data(
    'sensor-001',
    'temperature',
    '-1h',
    'now()'
)
```

### Security Best Practices

### 1. Device Authentication

```python
# Mutual TLS authentication
import ssl
import socket

def create_secure_client(device_cert, device_key, ca_cert):
    """Create TLS-secured client"""
    
    context = ssl.create_default_context(ssl.Purpose.SERVER_AUTH)
    context.load_cert_chain(certfile=device_cert, keyfile=device_key)
    context.load_verify_locations(cafile=ca_cert)
    
    # Require server certificate verification
    context.verify_mode = ssl.CERT_REQUIRED
    context.check_hostname = True
    
    return context

# Connect with mutual TLS
context = create_secure_client(
    '/path/to/device-cert.pem',
    '/path/to/device-key.pem',
    '/path/to/ca-cert.pem'
)

sock = socket.create_connection(('iot.example.com', 8883))
secure_sock = context.wrap_socket(sock, server_hostname='iot.example.com')
```

### 2. Data Encryption

```python
from cryptography.fernet import Fernet

class SecureDevice:
    def __init__(self, encryption_key):
        self.cipher = Fernet(encryption_key)
    
    def encrypt_payload(self, data):
        """Encrypt sensitive data before transmission"""
        json_data = json.dumps(data)
        encrypted = self.cipher.encrypt(json_data.encode())
        return encrypted
    
    def decrypt_payload(self, encrypted_data):
        """Decrypt received data"""
        decrypted = self.cipher.decrypt(encrypted_data)
        return json.loads(decrypted.decode())
```

### Key Takeaways

1. **IoT architecture** spans devices, connectivity, platform, and cloud layers
2. **Protocols**: MQTT for low-power, HTTP for simplicity, CoAP for constrained devices
3. **Device shadows** maintain state synchronization between device and cloud
4. **Stream processing** enables real-time data analysis and alerting
5. **Time-series databases** optimized for IoT telemetry storage
6. **Security**: Use TLS, device certificates, and encryption

### Next Steps

- Explore cloud-specific IoT platforms (AWS IoT, Azure IoT Hub, Google Cloud IoT)
- Learn about edge analytics and ML inference on devices
- Study IoT security in depth

---

## IoT Platforms - AWS IoT, Azure IoT, GCP IoT

# IoT Platforms: AWS IoT, Azure IoT, and Google Cloud IoT

### Overview

Major cloud providers offer comprehensive IoT platforms with device management, messaging, analytics, and integration capabilities. This lesson compares AWS IoT Core, Azure IoT Hub, and Google Cloud IoT Core.

### AWS IoT Core

### Architecture

```
Device → AWS IoT Core → Rules Engine → AWS Services
                  ↓
            Device Shadow
                  ↓
           IoT Analytics
```

### Device Connection

**Python Device SDK**
```python
from AWSIoTPythonSDK.MQTTLib import AWSIoTMQTTClient
import json
import time

class AWSIoTDevice:
    def __init__(self, client_id, endpoint, cert_path, key_path, ca_path):
        # Initialize MQTT client
        self.client = AWSIoTMQTTClient(client_id)
        self.client.configureEndpoint(endpoint, 8883)
        self.client.configureCredentials(ca_path, key_path, cert_path)
        
        # Configure connection
        self.client.configureAutoReconnectBackoffTime(1, 32, 20)
        self.client.configureOfflinePublishQueueing(-1)
        self.client.configureDrainingFrequency(2)
        self.client.configureConnectDisconnectTimeout(10)
        self.client.configureMQTTOperationTimeout(5)
    
    def connect(self):
        """Connect to AWS IoT Core"""
        self.client.connect()
        print("Connected to AWS IoT Core")
    
    def publish_telemetry(self, device_id, data):
        """Publish sensor data"""
        topic = f"devices/{device_id}/telemetry"
        
        payload = {
            "deviceId": device_id,
            "timestamp": int(time.time() * 1000),
            "temperature": data['temperature'],
            "humidity": data['humidity'],
            "pressure": data['pressure']
        }
        
        self.client.publish(topic, json.dumps(payload), 1)
    
    def subscribe_commands(self, device_id, callback):
        """Subscribe to device commands"""
        topic = f"devices/{device_id}/commands"
        self.client.subscribe(topic, 1, callback)
    
    def update_shadow(self, device_id, state):
        """Update device shadow"""
        topic = f"$aws/things/{device_id}/shadow/update"
        
        payload = {
            "state": {
                "reported": state
            }
        }
        
        self.client.publish(topic, json.dumps(payload), 1)

# Custom callback for commands
def command_callback(client, userdata, message):
    payload = json.loads(message.payload)
    print(f"Received command: {payload}")
    
    # Execute command
    if payload['action'] == 'reboot':
        print("Rebooting device...")

# Usage
device = AWSIoTDevice(
    client_id="sensor-001",
    endpoint="your-endpoint.iot.us-east-1.amazonaws.com",
    cert_path="/path/to/certificate.pem.crt",
    key_path="/path/to/private.pem.key",
    ca_path="/path/to/AmazonRootCA1.pem"
)

device.connect()
device.subscribe_commands("sensor-001", command_callback)

# Publish telemetry
while True:
    telemetry = {
        'temperature': 25.5,
        'humidity': 60.0,
        'pressure': 1013.25
    }
    device.publish_telemetry("sensor-001", telemetry)
    time.sleep(60)
```

### AWS IoT Rules Engine

**Rules for Data Processing**
```json
{
  "sql": "SELECT * FROM 'devices/+/telemetry' WHERE temperature > 30",
  "actions": [
    {
      "lambda": {
        "functionArn": "arn:aws:lambda:us-east-1:123456789012:function:ProcessHighTemp"
      }
    },
    {
      "dynamoDBv2": {
        "roleArn": "arn:aws:iam::123456789012:role/IoTDynamoDBRole",
        "putItem": {
          "tableName": "TemperatureAlerts"
        }
      }
    },
    {
      "sns": {
        "targetArn": "arn:aws:sns:us-east-1:123456789012:HighTempAlert",
        "roleArn": "arn:aws:iam::123456789012:role/IoTSNSRole"
      }
    }
  ]
}
```

**CloudFormation Template**
```yaml
AWSTemplateFormatVersion: '2010-09-09'
Resources:
  # IoT Thing
  MyIoTThing:
    Type: AWS::IoT::Thing
    Properties:
      ThingName: sensor-001
      AttributePayload:
        Attributes:
          location: "Building-A"
          type: "temperature-sensor"
  
  # IoT Policy
  MyIoTPolicy:
    Type: AWS::IoT::Policy
    Properties:
      PolicyName: SensorPolicy
      PolicyDocument:
        Version: '2012-10-17'
        Statement:
          - Effect: Allow
            Action:
              - iot:Connect
            Resource:
              - !Sub 'arn:aws:iot:${AWS::Region}:${AWS::AccountId}:client/sensor-*'
          - Effect: Allow
            Action:
              - iot:Publish
            Resource:
              - !Sub 'arn:aws:iot:${AWS::Region}:${AWS::AccountId}:topic/devices/*/telemetry'
          - Effect: Allow
            Action:
              - iot:Subscribe
            Resource:
              - !Sub 'arn:aws:iot:${AWS::Region}:${AWS::AccountId}:topicfilter/devices/*/commands'
  
  # IoT Rule
  TemperatureRule:
    Type: AWS::IoT::TopicRule
    Properties:
      RuleName: HighTemperatureAlert
      TopicRulePayload:
        Sql: "SELECT * FROM 'devices/+/telemetry' WHERE temperature > 30"
        Actions:
          - Lambda:
              FunctionArn: !GetAtt ProcessFunction.Arn
          - DynamoDBv2:
              RoleArn: !GetAtt IoTDynamoDBRole.Arn
              PutItem:
                TableName: !Ref AlertsTable
```

### AWS IoT Device Shadow
```python
# Working with Device Shadows
import json

def update_device_shadow(iot_client, thing_name, desired_state):
    """Update shadow desired state"""
    shadow_update = {
        "state": {
            "desired": desired_state
        }
    }
    
    response = iot_client.update_thing_shadow(
        thingName=thing_name,
        payload=json.dumps(shadow_update)
    )
    
    return json.loads(response['payload'].read())

def get_device_shadow(iot_client, thing_name):
    """Get current shadow state"""
    response = iot_client.get_thing_shadow(thingName=thing_name)
    shadow = json.loads(response['payload'].read())
    
    return {
        'reported': shadow['state'].get('reported', {}),
        'desired': shadow['state'].get('desired', {}),
        'delta': shadow['state'].get('delta', {})
    }

# Usage
import boto3

iot_data = boto3.client('iot-data')

# Set desired temperature
update_device_shadow(iot_data, 'thermostat-001', {
    'targetTemperature': 22,
    'mode': 'cooling'
})

# Get shadow state
shadow = get_device_shadow(iot_data, 'thermostat-001')
print(f"Current: {shadow['reported']}")
print(f"Desired: {shadow['desired']}")
print(f"Delta: {shadow['delta']}")
```

### Azure IoT Hub

### Architecture

```
Device → IoT Hub → Event Hub → Stream Analytics → Storage/PowerBI
              ↓
        Device Twins
              ↓
        IoT Hub Routes
```

### Device Connection

**C# Device SDK**
```csharp
using Microsoft.Azure.Devices.Client;
using Newtonsoft.Json;
using System;
using System.Text;
using System.Threading.Tasks;

public class AzureIoTDevice
{
    private DeviceClient deviceClient;
    private string deviceId;
    
    public AzureIoTDevice(string connectionString, string deviceId)
    {
        this.deviceId = deviceId;
        this.deviceClient = DeviceClient.CreateFromConnectionString(
            connectionString, 
            TransportType.Mqtt);
    }
    
    public async Task ConnectAsync()
    {
        await deviceClient.OpenAsync();
        Console.WriteLine("Connected to Azure IoT Hub");
        
        // Set up method handlers
        await deviceClient.SetMethodDefaultHandlerAsync(
            DefaultMethodHandler, 
            null);
        
        // Set up desired property change handler
        await deviceClient.SetDesiredPropertyUpdateCallbackAsync(
            OnDesiredPropertyChanged, 
            null);
    }
    
    public async Task SendTelemetryAsync(object data)
    {
        var json = JsonConvert.SerializeObject(new
        {
            deviceId = deviceId,
            timestamp = DateTime.UtcNow,
            data = data
        });
        
        var message = new Message(Encoding.UTF8.GetBytes(json))
        {
            ContentType = "application/json",
            ContentEncoding = "utf-8"
        };
        
        // Add custom properties
        message.Properties.Add("messageType", "telemetry");
        message.Properties.Add("temperatureAlert", 
            data.temperature > 30 ? "true" : "false");
        
        await deviceClient.SendEventAsync(message);
        Console.WriteLine($"Sent: {json}");
    }
    
    public async Task UpdateReportedPropertiesAsync(object properties)
    {
        var reportedProperties = new TwinCollection();
        
        foreach (var prop in properties.GetType().GetProperties())
        {
            reportedProperties[prop.Name] = prop.GetValue(properties);
        }
        
        await deviceClient.UpdateReportedPropertiesAsync(reportedProperties);
    }
    
    private Task<MethodResponse> DefaultMethodHandler(
        MethodRequest methodRequest, 
        object userContext)
    {
        Console.WriteLine($"Direct method called: {methodRequest.Name}");
        
        // Parse method request
        var data = JsonConvert.DeserializeObject<dynamic>(
            methodRequest.DataAsJson);
        
        // Execute method
        switch (methodRequest.Name)
        {
            case "Reboot":
                Console.WriteLine("Rebooting device...");
                break;
            case "FirmwareUpdate":
                Console.WriteLine($"Updating to version {data.version}");
                break;
        }
        
        // Return response
        var result = new { result = "Success" };
        return Task.FromResult(
            new MethodResponse(
                Encoding.UTF8.GetBytes(JsonConvert.SerializeObject(result)),
                200));
    }
    
    private Task OnDesiredPropertyChanged(
        TwinCollection desiredProperties, 
        object userContext)
    {
        Console.WriteLine("Desired properties updated:");
        Console.WriteLine(JsonConvert.SerializeObject(desiredProperties));
        
        // Apply desired properties
        if (desiredProperties.Contains("targetTemperature"))
        {
            var targetTemp = desiredProperties["targetTemperature"];
            Console.WriteLine($"Setting target temperature to {targetTemp}");
        }
        
        return Task.CompletedTask;
    }
}

// Usage
class Program
{
    static async Task Main(string[] args)
    {
        var connectionString = "HostName=your-hub.azure-devices.net;DeviceId=sensor-001;SharedAccessKey=...";
        var device = new AzureIoTDevice(connectionString, "sensor-001");
        
        await device.ConnectAsync();
        
        // Send telemetry every 10 seconds
        while (true)
        {
            var telemetry = new
            {
                temperature = 25.5 + (new Random().NextDouble() * 10),
                humidity = 60.0,
                pressure = 1013.25
            };
            
            await device.SendTelemetryAsync(telemetry);
            await Task.Delay(10000);
        }
    }
}
```

### Azure IoT Hub Message Routing

**Route Configuration**
```json
{
  "routes": [
    {
      "name": "HighTemperatureRoute",
      "source": "DeviceMessages",
      "condition": "temperature > 30",
      "endpointNames": ["HighTempQueue"],
      "isEnabled": true
    },
    {
      "name": "TelemetryRoute",
      "source": "DeviceMessages",
      "condition": "true",
      "endpointNames": ["TelemetryEventHub"],
      "isEnabled": true
    }
  ],
  "endpoints": [
    {
      "type": "EventHub",
      "name": "TelemetryEventHub",
      "connectionString": "Endpoint=sb://...",
      "subscriptionId": "...",
      "resourceGroup": "..."
    },
    {
      "type": "ServiceBusQueue",
      "name": "HighTempQueue",
      "connectionString": "Endpoint=sb://...",
      "subscriptionId": "...",
      "resourceGroup": "..."
    }
  ]
}
```

### Azure Stream Analytics

**Query for Real-Time Processing**
```sql
-- Process IoT Hub messages
SELECT
    deviceId,
    System.Timestamp AS windowEnd,
    AVG(temperature) AS avgTemperature,
    MAX(temperature) AS maxTemperature,
    MIN(temperature) AS minTemperature,
    COUNT(*) AS messageCount
INTO
    [OutputBlobStorage]
FROM
    [IoTHubInput]
TIMESTAMP BY
    timestamp
GROUP BY
    deviceId,
    TumblingWindow(minute, 5)

-- Detect anomalies
SELECT
    deviceId,
    temperature,
    AnomalyDetection_SpikeAndDip(temperature, 95, 120, 'spikesanddips')
        OVER(LIMIT DURATION(minute, 5)) AS anomaly
INTO
    [AlertsOutput]
FROM
    [IoTHubInput]
TIMESTAMP BY timestamp
```

### Google Cloud IoT Core

### Architecture

```
Device → Cloud IoT Core → Pub/Sub → Dataflow → BigQuery
                     ↓
              Device Config
                     ↓
              Device State
```

### Device Connection

**Python Device SDK**
```python
import jwt
import datetime
import ssl
import paho.mqtt.client as mqtt

class GCPIoTDevice:
    def __init__(self, project_id, cloud_region, registry_id, device_id, 
                 private_key_file):
        self.project_id = project_id
        self.cloud_region = cloud_region
        self.registry_id = registry_id
        self.device_id = device_id
        self.private_key_file = private_key_file
        
        # MQTT client
        self.client = mqtt.Client(
            client_id=f'projects/{project_id}/locations/{cloud_region}/'
                     f'registries/{registry_id}/devices/{device_id}')
        
        # Set callback handlers
        self.client.on_connect = self.on_connect
        self.client.on_publish = self.on_publish
        self.client.on_message = self.on_message
        
    def create_jwt(self):
        """Create JSON Web Token for authentication"""
        token = {
            'iat': datetime.datetime.utcnow(),
            'exp': datetime.datetime.utcnow() + datetime.timedelta(minutes=60),
            'aud': self.project_id
        }
        
        with open(self.private_key_file, 'r') as f:
            private_key = f.read()
        
        return jwt.encode(token, private_key, algorithm='RS256')
    
    def connect(self):
        """Connect to Google Cloud IoT Core"""
        # Set username and password
        self.client.username_pw_set(
            username='unused',
            password=self.create_jwt())
        
        # Enable SSL/TLS
        self.client.tls_set(ca_certs='/path/to/roots.pem',
                           tls_version=ssl.PROTOCOL_TLSv1_2)
        
        # Connect
        self.client.connect('mqtt.googleapis.com', 8883)
        self.client.loop_start()
    
    def on_connect(self, client, userdata, flags, rc):
        print(f'Connected with result code {rc}')
        
        # Subscribe to configuration topic
        config_topic = f'/devices/{self.device_id}/config'
        self.client.subscribe(config_topic, qos=1)
        
        # Subscribe to commands topic
        commands_topic = f'/devices/{self.device_id}/commands/#'
        self.client.subscribe(commands_topic, qos=0)
    
    def on_publish(self, client, userdata, mid):
        print(f'Message {mid} published')
    
    def on_message(self, client, userdata, message):
        """Handle configuration and command messages"""
        payload = message.payload.decode('utf-8')
        
        if '/config' in message.topic:
            print(f'Received configuration: {payload}')
            self.apply_config(payload)
        elif '/commands' in message.topic:
            print(f'Received command: {payload}')
            self.execute_command(payload)
    
    def publish_telemetry(self, data):
        """Publish telemetry to Cloud IoT Core"""
        topic = f'/devices/{self.device_id}/events'
        
        payload = json.dumps({
            'deviceId': self.device_id,
            'timestamp': datetime.datetime.utcnow().isoformat(),
            'data': data
        })
        
        self.client.publish(topic, payload, qos=1)
    
    def publish_state(self, state):
        """Update device state"""
        topic = f'/devices/{self.device_id}/state'
        
        payload = json.dumps(state)
        self.client.publish(topic, payload, qos=1)
    
    def apply_config(self, config):
        """Apply configuration from cloud"""
        config_data = json.loads(config)
        # Apply configuration...
        print(f'Applied config: {config_data}')
    
    def execute_command(self, command):
        """Execute command from cloud"""
        # Execute command...
        print(f'Executed command: {command}')

# Usage
device = GCPIoTDevice(
    project_id='my-project',
    cloud_region='us-central1',
    registry_id='my-registry',
    device_id='sensor-001',
    private_key_file='/path/to/rsa_private.pem'
)

device.connect()

# Publish telemetry
while True:
    telemetry = {
        'temperature': 25.5,
        'humidity': 60.0
    }
    device.publish_telemetry(telemetry)
    time.sleep(60)
```

### Google Cloud Dataflow Processing

**Apache Beam Pipeline**
```python
import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions
from apache_beam.io import ReadFromPubSub
from apache_beam.io.gcp.bigquery import WriteToBigQuery
import json

class ParseTelemetry(beam.DoFn):
    def process(self, element):
        """Parse and enrich telemetry data"""
        data = json.loads(element.decode('utf-8'))
        
        # Add processing timestamp
        data['processedAt'] = datetime.datetime.utcnow().isoformat()
        
        # Calculate derived metrics
        if 'temperature' in data['data']:
            temp_f = (data['data']['temperature'] * 9/5) + 32
            data['data']['temperatureFahrenheit'] = temp_f
        
        yield data

class DetectAnomalies(beam.DoFn):
    def process(self, element):
        """Detect anomalous readings"""
        if element['data'].get('temperature', 0) > 50:
            yield {
                'deviceId': element['deviceId'],
                'timestamp': element['timestamp'],
                'anomalyType': 'HIGH_TEMPERATURE',
                'value': element['data']['temperature']
            }

def run_pipeline():
    options = PipelineOptions()
    
    with beam.Pipeline(options=options) as pipeline:
        # Read from Pub/Sub
        telemetry = (pipeline
            | 'Read from Pub/Sub' >> ReadFromPubSub(
                subscription='projects/my-project/subscriptions/telemetry-sub')
            | 'Parse' >> beam.ParDo(ParseTelemetry())
        )
        
        # Write all data to BigQuery
        telemetry | 'Write to BigQuery' >> WriteToBigQuery(
            table='my-project:iot_data.telemetry',
            schema='deviceId:STRING,timestamp:TIMESTAMP,data:RECORD'
        )
        
        # Detect and handle anomalies
        anomalies = telemetry | 'Detect Anomalies' >> beam.ParDo(DetectAnomalies())
        
        # Send alerts
        anomalies | 'Send Alerts' >> beam.Map(send_alert)

if __name__ == '__main__':
    run_pipeline()
```

### Platform Comparison

| Feature | AWS IoT Core | Azure IoT Hub | Google Cloud IoT |
|---------|-------------|---------------|------------------|
| **Protocol Support** | MQTT, HTTPS, WebSocket | MQTT, AMQP, HTTPS | MQTT, HTTP |
| **Device Management** | Thing Registry, Jobs | Device Registry, Twins | Device Registry |
| **Rules/Routing** | Rules Engine | Message Routes | Pub/Sub |
| **Edge Computing** | Greengrass | IoT Edge | Edge TPU |
| **Security** | X.509, Custom Auth | X.509, SAS, TPM | RS256/ES256 JWT |
| **Pricing Model** | Messages + connections | Messages + operations | MB data |
| **Integration** | 20+ AWS services | Azure services | GCP services |

### Key Takeaways

1. **AWS IoT Core**: Strongest integration with AWS ecosystem, powerful Rules Engine
2. **Azure IoT Hub**: Enterprise-focused, excellent Device Twins, Stream Analytics
3. **Google Cloud IoT**: Strong data analytics with BigQuery and Dataflow
4. **All platforms** support MQTT, device management, and cloud integration
5. **Choose based on**: Existing cloud provider, specific features needed, pricing
6. **Security**: All support certificate-based authentication and encryption

### Next Steps

- Explore edge computing with AWS Greengrass, Azure IoT Edge
- Learn about IoT analytics and machine learning
- Study device provisioning at scale

---

## AI/ML in Cloud - Overview

# AI/ML in Cloud - Overview

### Overview

Cloud platforms provide comprehensive AI and machine learning services that democratize access to advanced capabilities. From pre-trained models to custom ML workflows, cloud providers offer tools for every use case and skill level.

### AI/ML Service Tiers

### Three Levels of ML Services

```
┌─────────────────────────────────────────┐
│  Pre-trained AI APIs (Highest Level)   │
│  - Vision, Speech, Language, Translation│
│  - No ML expertise required             │
│  - Ready-to-use via API calls           │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│  AutoML (Medium Level)                  │
│  - Custom models with minimal coding    │
│  - Transfer learning                    │
│  - Some ML knowledge helpful            │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│  Custom ML (Lowest Level)               │
│  - Full control over models             │
│  - Requires ML expertise                │
│  - Frameworks: TensorFlow, PyTorch      │
└─────────────────────────────────────────┘
```

### Pre-trained AI Services

### 1. Computer Vision

**AWS Rekognition Example**
```python
import boto3
from PIL import Image
import io

rekognition = boto3.client('rekognition')

def analyze_image(image_path):
    """Detect objects, faces, and text in images"""
    
    with open(image_path, 'rb') as image_file:
        image_bytes = image_file.read()
    
    # Detect labels (objects, scenes, activities)
    labels_response = rekognition.detect_labels(
        Image={'Bytes': image_bytes},
        MaxLabels=10,
        MinConfidence=80
    )
    
    print("Detected labels:")
    for label in labels_response['Labels']:
        print(f"  {label['Name']}: {label['Confidence']:.2f}%")
    
    # Detect faces
    faces_response = rekognition.detect_faces(
        Image={'Bytes': image_bytes},
        Attributes=['ALL']
    )
    
    print("\nDetected faces:")
    for face in faces_response['FaceDetails']:
        print(f"  Age range: {face['AgeRange']['Low']}-{face['AgeRange']['High']}")
        print(f"  Gender: {face['Gender']['Value']} ({face['Gender']['Confidence']:.2f}%)")
        print(f"  Emotions: {face['Emotions'][0]['Type']} ({face['Emotions'][0]['Confidence']:.2f}%)")
    
    # Detect text
    text_response = rekognition.detect_text(
        Image={'Bytes': image_bytes}
    )
    
    print("\nDetected text:")
    for text in text_response['TextDetections']:
        if text['Type'] == 'LINE':
            print(f"  {text['DetectedText']} ({text['Confidence']:.2f}%)")
    
    return {
        'labels': labels_response['Labels'],
        'faces': faces_response['FaceDetails'],
        'text': text_response['TextDetections']
    }

# Usage
results = analyze_image('photo.jpg')
```

**Azure Computer Vision Example**
```python
from azure.cognitiveservices.vision.computervision import ComputerVisionClient
from azure.cognitiveservices.vision.computervision.models import VisualFeatureTypes
from msrest.authentication import CognitiveServicesCredentials

subscription_key = "YOUR_SUBSCRIPTION_KEY"
endpoint = "https://YOUR_RESOURCE.cognitiveservices.azure.com/"

credentials = CognitiveServicesCredentials(subscription_key)
client = ComputerVisionClient(endpoint, credentials)

def analyze_image_azure(image_url):
    """Analyze image using Azure Computer Vision"""
    
    # Specify features to extract
    features = [
        VisualFeatureTypes.categories,
        VisualFeatureTypes.description,
        VisualFeatureTypes.faces,
        VisualFeatureTypes.objects,
        VisualFeatureTypes.tags,
        VisualFeatureTypes.brands
    ]
    
    # Analyze image
    results = client.analyze_image(image_url, visual_features=features)
    
    # Print description
    print("Image description:")
    for caption in results.description.captions:
        print(f"  {caption.text} (confidence: {caption.confidence:.2f})")
    
    # Print detected objects
    print("\nDetected objects:")
    for obj in results.objects:
        print(f"  {obj.object_property} at ({obj.rectangle.x}, {obj.rectangle.y})")
    
    # Print tags
    print("\nTags:")
    for tag in results.tags:
        print(f"  {tag.name}: {tag.confidence:.2f}")
    
    return results

# Usage
results = analyze_image_azure('https://example.com/image.jpg')
```

### 2. Natural Language Processing

**Google Cloud Natural Language API**
```python
from google.cloud import language_v1

def analyze_text(text):
    """Analyze text for entities, sentiment, and syntax"""
    
    client = language_v1.LanguageServiceClient()
    document = language_v1.Document(
        content=text,
        type_=language_v1.Document.Type.PLAIN_TEXT
    )
    
    # Analyze sentiment
    sentiment = client.analyze_sentiment(
        request={'document': document}
    ).document_sentiment
    
    print(f"Sentiment: {sentiment.score:.2f} (magnitude: {sentiment.magnitude:.2f})")
    
    # Extract entities
    entities_response = client.analyze_entities(
        request={'document': document}
    )
    
    print("\nEntities:")
    for entity in entities_response.entities:
        print(f"  {entity.name} ({entity.type_.name}): {entity.salience:.2f}")
    
    # Analyze syntax
    syntax_response = client.analyze_syntax(
        request={'document': document}
    )
    
    print("\nSyntax analysis:")
    for token in syntax_response.tokens[:5]:  # First 5 tokens
        print(f"  {token.text.content}: {token.part_of_speech.tag.name}")
    
    # Classify content
    categories = client.classify_text(
        request={'document': document}
    ).categories
    
    print("\nCategories:")
    for category in categories:
        print(f"  {category.name}: {category.confidence:.2f}")

# Usage
text = """
Google Cloud Platform is a suite of cloud computing services that runs on 
the same infrastructure that Google uses internally for its end-user products. 
It provides computing, storage, networking, and machine learning capabilities.
"""

analyze_text(text)
```

**AWS Comprehend Example**
```python
import boto3
import json

comprehend = boto3.client('comprehend')

def analyze_text_aws(text):
    """Analyze text using AWS Comprehend"""
    
    # Detect language
    language = comprehend.detect_dominant_language(Text=text)
    lang_code = language['Languages'][0]['LanguageCode']
    
    print(f"Language: {lang_code}")
    
    # Detect sentiment
    sentiment = comprehend.detect_sentiment(
        Text=text,
        LanguageCode=lang_code
    )
    
    print(f"\nSentiment: {sentiment['Sentiment']}")
    print(f"Scores: {json.dumps(sentiment['SentimentScore'], indent=2)}")
    
    # Extract entities
    entities = comprehend.detect_entities(
        Text=text,
        LanguageCode=lang_code
    )
    
    print("\nEntities:")
    for entity in entities['Entities']:
        print(f"  {entity['Text']} ({entity['Type']}): {entity['Score']:.2f}")
    
    # Extract key phrases
    phrases = comprehend.detect_key_phrases(
        Text=text,
        LanguageCode=lang_code
    )
    
    print("\nKey Phrases:")
    for phrase in phrases['KeyPhrases']:
        print(f"  {phrase['Text']}: {phrase['Score']:.2f}")
    
    return {
        'language': lang_code,
        'sentiment': sentiment,
        'entities': entities['Entities'],
        'phrases': phrases['KeyPhrases']
    }
```

### 3. Speech Services

**Azure Speech Services**
```python
import azure.cognitiveservices.speech as speechsdk

def speech_to_text(audio_file):
    """Convert speech to text"""
    
    speech_config = speechsdk.SpeechConfig(
        subscription="YOUR_KEY",
        region="eastus"
    )
    
    audio_config = speechsdk.audio.AudioConfig(filename=audio_file)
    
    speech_recognizer = speechsdk.SpeechRecognizer(
        speech_config=speech_config,
        audio_config=audio_config
    )
    
    result = speech_recognizer.recognize_once()
    
    if result.reason == speechsdk.ResultReason.RecognizedSpeech:
        print(f"Recognized: {result.text}")
        return result.text
    elif result.reason == speechsdk.ResultReason.NoMatch:
        print("No speech could be recognized")
    elif result.reason == speechsdk.ResultReason.Canceled:
        print(f"Canceled: {result.cancellation_details.reason}")

def text_to_speech(text, output_file):
    """Convert text to speech"""
    
    speech_config = speechsdk.SpeechConfig(
        subscription="YOUR_KEY",
        region="eastus"
    )
    
    # Set voice
    speech_config.speech_synthesis_voice_name = "en-US-AriaNeural"
    
    audio_config = speechsdk.audio.AudioOutputConfig(filename=output_file)
    
    synthesizer = speechsdk.SpeechSynthesizer(
        speech_config=speech_config,
        audio_config=audio_config
    )
    
    result = synthesizer.speak_text_async(text).get()
    
    if result.reason == speechsdk.ResultReason.SynthesizingAudioCompleted:
        print(f"Speech synthesized to {output_file}")
    else:
        print(f"Error: {result.cancellation_details.reason}")

# Usage
transcription = speech_to_text("recording.wav")
text_to_speech("Hello, this is a test.", "output.wav")
```

### AutoML Services

### 1. AWS SageMaker Autopilot

```python
import boto3
import sagemaker
from sagemaker import AutoML

session = sagemaker.Session()
role = 'arn:aws:iam::ACCOUNT:role/SageMakerRole'

def train_automl_model(s3_input_data, target_column):
    """Automatically train and tune a model"""
    
    automl = AutoML(
        role=role,
        target_attribute_name=target_column,
        sagemaker_session=session,
        max_candidates=10
    )
    
    # Start AutoML job
    automl.fit(
        s3_input_data,
        job_name='customer-churn-automl',
        wait=False,
        logs=False
    )
    
    print(f"AutoML job started: {automl.current_job_name}")
    
    return automl

def deploy_best_model(automl):
    """Deploy the best candidate model"""
    
    # Wait for job completion
    automl.wait()
    
    # Get best candidate
    best_candidate = automl.describe_auto_ml_job()['BestCandidate']
    
    print(f"Best model: {best_candidate['CandidateName']}")
    print(f"Objective metric: {best_candidate['FinalAutoMLJobObjectiveMetric']}")
    
    # Deploy model
    predictor = automl.deploy(
        initial_instance_count=1,
        instance_type='ml.m5.xlarge',
        endpoint_name='churn-prediction-endpoint'
    )
    
    return predictor

# Usage
automl = train_automl_model(
    's3://my-bucket/training-data/',
    target_column='churn'
)

# Later, after training completes
predictor = deploy_best_model(automl)

# Make predictions
predictions = predictor.predict({
    'age': 35,
    'tenure': 24,
    'monthly_charges': 79.99
})
```

### 2. Google Cloud AutoML

```python
from google.cloud import automl

def create_dataset(project_id, dataset_name):
    """Create AutoML dataset"""
    
    client = automl.AutoMlClient()
    project_location = f"projects/{project_id}/locations/us-central1"
    
    # Create dataset
    dataset = automl.Dataset(
        display_name=dataset_name,
        tables_dataset_metadata={}
    )
    
    response = client.create_dataset(
        parent=project_location,
        dataset=dataset
    )
    
    print(f"Dataset created: {response.name}")
    return response

def train_automl_model(project_id, dataset_id, target_column):
    """Train AutoML Tables model"""
    
    client = automl.AutoMlClient()
    project_location = f"projects/{project_id}/locations/us-central1"
    
    # Configure training
    model = automl.Model(
        display_name="customer_churn_model",
        dataset_id=dataset_id,
        tables_model_metadata={
            "target_column_spec": {"name": target_column},
            "train_budget_milli_node_hours": 1000
        }
    )
    
    # Start training
    response = client.create_model(
        parent=project_location,
        model=model
    )
    
    print("Training started...")
    result = response.result()  # Wait for completion
    
    print(f"Model trained: {result.name}")
    return result

def predict_automl(project_id, model_id, inputs):
    """Make predictions using AutoML model"""
    
    client = automl.PredictionServiceClient()
    model_path = f"projects/{project_id}/locations/us-central1/models/{model_id}"
    
    # Prepare payload
    payload = {
        "row": {
            "values": inputs
        }
    }
    
    response = client.predict(
        name=model_path,
        payload=payload
    )
    
    for result in response.payload:
        print(f"Prediction: {result.tables.value}")
        print(f"Confidence: {result.tables.score}")
    
    return response

# Usage
dataset = create_dataset('my-project', 'customer-churn-dataset')
model = train_automl_model('my-project', dataset.name.split('/')[-1], 'churn')
predictions = predict_automl('my-project', model.name.split('/')[-1], 
                             [35, 24, 79.99])
```

### Custom ML Training

### 1. TensorFlow on Cloud

```python
import tensorflow as tf
from google.cloud import storage

def build_model():
    """Build custom neural network"""
    
    model = tf.keras.Sequential([
        tf.keras.layers.Dense(128, activation='relu', input_shape=(10,)),
        tf.keras.layers.Dropout(0.2),
        tf.keras.layers.Dense(64, activation='relu'),
        tf.keras.layers.Dropout(0.2),
        tf.keras.layers.Dense(1, activation='sigmoid')
    ])
    
    model.compile(
        optimizer='adam',
        loss='binary_crossentropy',
        metrics=['accuracy']
    )
    
    return model

def train_on_cloud(train_data, train_labels):
    """Train model on cloud infrastructure"""
    
    model = build_model()
    
    # TensorBoard callback
    tensorboard_cb = tf.keras.callbacks.TensorBoard(
        log_dir='gs://my-bucket/logs',
        histogram_freq=1
    )
    
    # Early stopping
    early_stopping_cb = tf.keras.callbacks.EarlyStopping(
        monitor='val_loss',
        patience=5,
        restore_best_weights=True
    )
    
    # Model checkpoint
    checkpoint_cb = tf.keras.callbacks.ModelCheckpoint(
        'gs://my-bucket/models/model_{epoch:02d}.h5',
        save_best_only=True
    )
    
    # Train
    history = model.fit(
        train_data,
        train_labels,
        epochs=50,
        batch_size=32,
        validation_split=0.2,
        callbacks=[tensorboard_cb, early_stopping_cb, checkpoint_cb]
    )
    
    # Save final model
    model.save('gs://my-bucket/models/final_model')
    
    return model, history

# Upload model for serving
def deploy_model(model_path, model_name):
    """Deploy model to AI Platform"""
    
    from google.cloud import aiplatform
    
    aiplatform.init(project='my-project', location='us-central1')
    
    model = aiplatform.Model.upload(
        display_name=model_name,
        artifact_uri=model_path,
        serving_container_image_uri='us-docker.pkg.dev/vertex-ai/prediction/tf2-cpu.2-8:latest'
    )
    
    endpoint = model.deploy(
        machine_type='n1-standard-4',
        min_replica_count=1,
        max_replica_count=5
    )
    
    return endpoint
```

### 2. PyTorch on AWS SageMaker

```python
import torch
import torch.nn as nn
from sagemaker.pytorch import PyTorch

class CustomModel(nn.Module):
    def __init__(self, input_dim, hidden_dim, output_dim):
        super(CustomModel, self).__init__()
        self.fc1 = nn.Linear(input_dim, hidden_dim)
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(hidden_dim, output_dim)
        self.sigmoid = nn.Sigmoid()
    
    def forward(self, x):
        x = self.fc1(x)
        x = self.relu(x)
        x = self.fc2(x)
        x = self.sigmoid(x)
        return x

# Training script (train.py)
def train_model():
    # Load data
    train_loader = get_train_loader()
    
    # Initialize model
    model = CustomModel(input_dim=10, hidden_dim=64, output_dim=1)
    criterion = nn.BCELoss()
    optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
    
    # Training loop
    for epoch in range(50):
        for batch_idx, (data, target) in enumerate(train_loader):
            optimizer.zero_grad()
            output = model(data)
            loss = criterion(output, target)
            loss.backward()
            optimizer.step()
    
    # Save model
    torch.save(model.state_dict(), '/opt/ml/model/model.pth')

# SageMaker training job
estimator = PyTorch(
    entry_point='train.py',
    role='arn:aws:iam::ACCOUNT:role/SageMakerRole',
    framework_version='1.8.0',
    py_version='py3',
    instance_count=1,
    instance_type='ml.p3.2xlarge',
    hyperparameters={
        'epochs': 50,
        'batch-size': 32,
        'learning-rate': 0.001
    }
)

estimator.fit('s3://my-bucket/training-data/')
```

### Key Takeaways

1. **Three service tiers**: Pre-trained APIs, AutoML, Custom ML
2. **Pre-trained APIs**: Quick implementation for common tasks (vision, NLP, speech)
3. **AutoML**: Custom models with minimal coding expertise
4. **Custom ML**: Full control for specialized use cases
5. **All platforms** support major frameworks (TensorFlow, PyTorch, Scikit-learn)
6. **Choose based on**: Use case complexity, available expertise, time constraints

### Next Steps

- Compare specific ML services across providers
- Learn about ML model deployment and monitoring
- Explore MLOps practices

---

## Machine Learning Services Comparison

# Machine Learning Services Comparison

### Overview

This lesson provides a detailed comparison of machine learning services across AWS, Azure, and Google Cloud Platform, helping you choose the right platform and services for your machine learning needs.

### Platform Overview

| Feature | AWS | Azure | Google Cloud |
|---------|-----|-------|--------------|
| **Primary ML Platform** | SageMaker | Azure Machine Learning | Vertex AI |
| **AutoML** | SageMaker Autopilot | Azure AutoML | AutoML (Vertex AI) |
| **Notebooks** | SageMaker Studio | Azure ML Studio | Vertex AI Workbench |
| **Model Registry** | SageMaker Model Registry | Azure ML Model Registry | Vertex AI Model Registry |
| **MLOps** | SageMaker Pipelines | Azure ML Pipelines | Vertex AI Pipelines |

### Managed ML Platforms

### AWS SageMaker

**Complete ML Workflow**
```python
import sagemaker
from sagemaker import get_execution_role
from sagemaker.estimator import Estimator

# Initialize
role = get_execution_role()
session = sagemaker.Session()

# 1. Data Preparation
from sagemaker.processing import ScriptProcessor

processor = ScriptProcessor(
    role=role,
    image_uri='683313688378.dkr.ecr.us-east-1.amazonaws.com/sagemaker-scikit-learn',
    command=['python3'],
    instance_type='ml.m5.xlarge',
    instance_count=1
)

processor.run(
    code='preprocessing.py',
    inputs=[
        sagemaker.processing.ProcessingInput(
            source='s3://my-bucket/raw-data/',
            destination='/opt/ml/processing/input'
        )
    ],
    outputs=[
        sagemaker.processing.ProcessingOutput(
            source='/opt/ml/processing/output',
            destination='s3://my-bucket/processed-data/'
        )
    ]
)

# 2. Model Training
estimator = Estimator(
    image_uri='683313688378.dkr.ecr.us-east-1.amazonaws.com/sagemaker-xgboost',
    role=role,
    instance_count=1,
    instance_type='ml.m5.xlarge',
    output_path='s3://my-bucket/models/'
)

estimator.set_hyperparameters(
    objective='binary:logistic',
    num_round=100,
    max_depth=5,
    eta=0.2
)

estimator.fit({'train': 's3://my-bucket/processed-data/train/'})

# 3. Hyperparameter Tuning
from sagemaker.tuner import HyperparameterTuner, IntegerParameter, ContinuousParameter

hyperparameter_ranges = {
    'max_depth': IntegerParameter(3, 10),
    'eta': ContinuousParameter(0.01, 0.3),
    'num_round': IntegerParameter(50, 200)
}

tuner = HyperparameterTuner(
    estimator=estimator,
    objective_metric_name='validation:auc',
    hyperparameter_ranges=hyperparameter_ranges,
    max_jobs=20,
    max_parallel_jobs=3
)

tuner.fit({'train': 's3://my-bucket/processed-data/train/'})

# 4. Model Deployment
predictor = estimator.deploy(
    initial_instance_count=1,
    instance_type='ml.m5.large',
    endpoint_name='my-model-endpoint'
)

# 5. Make Predictions
predictions = predictor.predict(test_data)

# 6. Monitor Model
from sagemaker.model_monitor import DefaultModelMonitor

monitor = DefaultModelMonitor(
    role=role,
    instance_count=1,
    instance_type='ml.m5.xlarge',
    max_runtime_in_seconds=1800
)

monitor.create_monitoring_schedule(
    endpoint_input=predictor.endpoint_name,
    output_s3_uri='s3://my-bucket/monitoring/',
    schedule_cron_expression='cron(0 * * * ? *)'  # Hourly
)
```

**SageMaker Features**
- **Built-in algorithms**: 17+ optimized algorithms
- **Bring your own container**: Full customization
- **Distributed training**: Automatic data/model parallelism
- **Spot training**: Save up to 90% on training costs
- **Multi-model endpoints**: Host multiple models on one endpoint

### Azure Machine Learning

**Complete ML Workflow**
```python
from azureml.core import Workspace, Experiment, Dataset
from azureml.core.compute import ComputeTarget, AmlCompute
from azureml.train.estimator import Estimator
from azureml.train.hyperdrive import GridParameterSampling, HyperDriveConfig
from azureml.core.model import Model

# Initialize workspace
ws = Workspace.from_config()

# 1. Data Preparation
datastore = ws.get_default_datastore()
dataset = Dataset.Tabular.from_delimited_files(
    path=(datastore, 'data/*.csv')
)

# Register dataset
dataset = dataset.register(
    workspace=ws,
    name='customer_data',
    description='Customer churn data'
)

# 2. Create/Get Compute Target
compute_config = AmlCompute.provisioning_configuration(
    vm_size='STANDARD_D3_V2',
    min_nodes=0,
    max_nodes=4
)

compute_target = ComputeTarget.create(
    ws, 
    'aml-compute', 
    compute_config
)

# 3. Create Experiment
experiment = Experiment(workspace=ws, name='churn-prediction')

# 4. Configure Training
from azureml.core import ScriptRunConfig

config = ScriptRunConfig(
    source_directory='./scripts',
    script='train.py',
    compute_target=compute_target,
    environment=Environment.from_pip_requirements(
        name='training-env',
        file_path='requirements.txt'
    )
)

# 5. Hyperparameter Tuning
from azureml.train.hyperdrive import uniform, choice

param_sampling = GridParameterSampling({
    '--learning-rate': uniform(0.001, 0.1),
    '--batch-size': choice(16, 32, 64),
    '--epochs': choice(10, 20, 30)
})

hyperdrive_config = HyperDriveConfig(
    run_config=config,
    hyperparameter_sampling=param_sampling,
    primary_metric_name='accuracy',
    primary_metric_goal=PrimaryMetricGoal.MAXIMIZE,
    max_total_runs=20,
    max_concurrent_runs=4
)

# 6. Submit Training
run = experiment.submit(hyperdrive_config)
run.wait_for_completion(show_output=True)

# 7. Register Model
best_run = run.get_best_run_by_primary_metric()
model = best_run.register_model(
    model_name='churn-model',
    model_path='outputs/model.pkl'
)

# 8. Deploy Model
from azureml.core.webservice import AciWebservice
from azureml.core.model import InferenceConfig

inference_config = InferenceConfig(
    entry_script='score.py',
    environment=environment
)

deployment_config = AciWebservice.deploy_configuration(
    cpu_cores=1,
    memory_gb=1
)

service = Model.deploy(
    workspace=ws,
    name='churn-service',
    models=[model],
    inference_config=inference_config,
    deployment_config=deployment_config
)

service.wait_for_deployment(show_output=True)

# 9. Test Endpoint
import requests
import json

scoring_uri = service.scoring_uri
headers = {'Content-Type': 'application/json'}

test_data = json.dumps({
    'data': [[35, 24, 79.99]]
})

response = requests.post(scoring_uri, data=test_data, headers=headers)
print(response.json())
```

**Azure ML Features**
- **Designer**: Visual ML pipeline builder
- **Automated ML**: AutoML with explainability
- **Responsible AI**: Model fairness and interpretability tools
- **MLflow integration**: Open-source MLOps
- **Azure Databricks integration**: Big data + ML

### Google Cloud Vertex AI

**Complete ML Workflow**
```python
from google.cloud import aiplatform

# Initialize
aiplatform.init(project='my-project', location='us-central1')

# 1. Create Dataset
dataset = aiplatform.TabularDataset.create(
    display_name='customer_churn_dataset',
    gcs_source='gs://my-bucket/data.csv'
)

# 2. AutoML Training
automl_job = aiplatform.AutoMLTabularTrainingJob(
    display_name='churn_automl_training',
    optimization_prediction_type='classification',
    optimization_objective='maximize-au-prc'
)

model = automl_job.run(
    dataset=dataset,
    target_column='churn',
    budget_milli_node_hours=1000,
    model_display_name='churn_model',
    disable_early_stopping=False
)

# 3. Custom Training (Alternative)
from google.cloud.aiplatform import CustomTrainingJob

job = CustomTrainingJob(
    display_name='custom_churn_training',
    script_path='trainer/task.py',
    container_uri='gcr.io/cloud-aiplatform/training/tf-cpu.2-8:latest',
    requirements=['pandas', 'scikit-learn'],
    model_serving_container_image_uri='gcr.io/cloud-aiplatform/prediction/tf2-cpu.2-8:latest'
)

model = job.run(
    dataset=dataset,
    replica_count=1,
    machine_type='n1-standard-4',
    args=['--epochs=50', '--batch-size=32']
)

# 4. Hyperparameter Tuning
from google.cloud.aiplatform import HyperparameterTuningJob

hp_job = HyperparameterTuningJob(
    display_name='hp_tuning',
    custom_job=job,
    metric_spec={
        'accuracy': 'maximize'
    },
    parameter_spec={
        'learning_rate': aiplatform.hyperparameter_tuning.DoubleParameterSpec(
            min=0.001, max=0.1, scale='log'
        ),
        'batch_size': aiplatform.hyperparameter_tuning.DiscreteParameterSpec(
            values=[16, 32, 64],
            scale='linear'
        )
    },
    max_trial_count=20,
    parallel_trial_count=3
)

hp_job.run()

# 5. Deploy Model
endpoint = aiplatform.Endpoint.create(display_name='churn_endpoint')

model.deploy(
    endpoint=endpoint,
    deployed_model_display_name='churn_v1',
    machine_type='n1-standard-2',
    min_replica_count=1,
    max_replica_count=5,
    traffic_percentage=100
)

# 6. Make Predictions
predictions = endpoint.predict(instances=[
    {'age': 35, 'tenure': 24, 'monthly_charges': 79.99}
])

# 7. Batch Predictions
batch_prediction_job = model.batch_predict(
    job_display_name='batch_prediction',
    gcs_source='gs://my-bucket/batch-input.csv',
    gcs_destination_prefix='gs://my-bucket/predictions/',
    machine_type='n1-standard-4',
    starting_replica_count=1,
    max_replica_count=5
)

# 8. Model Monitoring
from google.cloud.aiplatform import ModelDeploymentMonitoringJob

monitoring_job = ModelDeploymentMonitoringJob.create(
    display_name='churn_monitoring',
    endpoint=endpoint,
    logging_sampling_strategy=aiplatform.model_monitoring.RandomSampleConfig(
        sample_rate=0.1
    ),
    alert_config=aiplatform.model_monitoring.EmailAlertConfig(
        user_emails=['admin@example.com']
    )
)
```

**Vertex AI Features**
- **Unified platform**: Training, deployment, and management
- **Feature Store**: Centralized feature management
- **Explainable AI**: Model interpretability
- **Pipelines**: Kubeflow-based ML workflows
- **Matching Engine**: Vector similarity search

### Specialized ML Services

### Computer Vision

| Service | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Object Detection** | Rekognition | Computer Vision | Vision AI |
| **Face Recognition** | Rekognition | Face API | Vision AI |
| **OCR** | Textract | Computer Vision | Document AI |
| **Video Analysis** | Rekognition Video | Video Indexer | Video Intelligence |
| **Custom Vision** | Custom Labels | Custom Vision | AutoML Vision |

**Example: Custom Object Detection**
```python
# AWS Rekognition Custom Labels
import boto3

rekognition = boto3.client('rekognition')

# Train custom model
def create_project():
    response = rekognition.create_project(ProjectName='ProductDetection')
    return response['ProjectArn']

# Azure Custom Vision
from azure.cognitiveservices.vision.customvision.training import CustomVisionTrainingClient
from azure.cognitiveservices.vision.customvision.prediction import CustomVisionPredictionClient

training_client = CustomVisionTrainingClient(training_key, endpoint)
prediction_client = CustomVisionPredictionClient(prediction_key, endpoint)

# Create project
project = training_client.create_project('Product Detection')

# Add tags
tag1 = training_client.create_tag(project.id, 'laptop')
tag2 = training_client.create_tag(project.id, 'phone')

# Google AutoML Vision
from google.cloud import automl

client = automl.AutoMlClient()

project_location = f"projects/{project_id}/locations/us-central1"
dataset = automl.Dataset(
    display_name='product_detection',
    image_object_detection_dataset_metadata={}
)

created_dataset = client.create_dataset(
    parent=project_location,
    dataset=dataset
)
```

### Natural Language Processing

| Service | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Entity Recognition** | Comprehend | Text Analytics | Natural Language |
| **Sentiment Analysis** | Comprehend | Text Analytics | Natural Language |
| **Translation** | Translate | Translator | Translation |
| **Custom NLP** | Comprehend Custom | Language Understanding (LUIS) | AutoML Natural Language |

### Speech Services

| Service | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Speech-to-Text** | Transcribe | Speech-to-Text | Speech-to-Text |
| **Text-to-Speech** | Polly | Text-to-Speech | Text-to-Speech |
| **Custom Voice** | Polly Brand Voice | Custom Neural Voice | Custom Voice |

### Cost Comparison

### Training Costs (Approximate)

**AWS SageMaker**
```
ml.m5.xlarge:  $0.23/hour
ml.p3.2xlarge: $3.83/hour (GPU)
ml.p3.8xlarge: $14.69/hour (4 GPUs)
```

**Azure Machine Learning**
```
Standard_D3_v2:     $0.25/hour
Standard_NC6:        $0.90/hour (GPU)
Standard_NC24:       $3.60/hour (4 GPUs)
```

**Google Cloud Vertex AI**
```
n1-standard-4:   $0.19/hour
n1-highmem-64:   $3.05/hour
a2-highgpu-1g:   $3.67/hour (1 GPU)
```

### Inference Costs

**Real-time Predictions**
```
AWS:    $0.05/hour (ml.t2.medium)
Azure:  $0.11/hour (Standard_B1ms)
GCP:    $0.04/hour (n1-standard-1)
```

### Decision Matrix

### Choose AWS SageMaker If:
- ✅ Already using AWS ecosystem
- ✅ Need built-in algorithms
- ✅ Want spot training for cost savings
- ✅ Require edge deployment (SageMaker Edge)

### Choose Azure Machine Learning If:
- ✅ Already using Azure/Microsoft products
- ✅ Need AutoML with strong explainability
- ✅ Want visual ML designer
- ✅ Require tight integration with Azure Databricks

### Choose Google Cloud Vertex AI If:
- ✅ Already using GCP
- ✅ Need TensorFlow-focused platform
- ✅ Want unified ML platform
- ✅ Require strong BigQuery integration

### MLOps Comparison

| Feature | AWS | Azure | GCP |
|---------|-----|-------|-----|
| **Pipelines** | SageMaker Pipelines | Azure ML Pipelines | Vertex AI Pipelines |
| **Experiment Tracking** | SageMaker Experiments | Azure ML Experiments | Vertex AI Experiments |
| **Model Registry** | SageMaker Model Registry | Azure ML Model Registry | Vertex AI Model Registry |
| **CI/CD Integration** | CodePipeline | Azure DevOps | Cloud Build |
| **Feature Store** | SageMaker Feature Store | Azure Feature Store | Vertex AI Feature Store |

### Key Takeaways

1. **All three platforms** offer comprehensive ML capabilities
2. **SageMaker**: Best AWS integration, built-in algorithms, spot training
3. **Azure ML**: Strong AutoML, visual designer, MLflow support
4. **Vertex AI**: Unified platform, TensorFlow focus, BigQuery integration
5. **Cost**: Generally comparable, optimize with spot/preemptible instances
6. **Choose based on**: Existing cloud usage, specific features, team expertise

### Next Steps

- Explore Big Data services for ML at scale
- Learn about ML model deployment patterns
- Study MLOps best practices

---

## Big Data in Cloud

# Big Data in Cloud

### Overview

Cloud platforms provide scalable infrastructure and managed services for processing massive datasets. From batch processing to real-time streaming, cloud big data services enable organizations to extract insights from petabytes of data.

### Big Data Architecture Patterns

### Lambda Architecture

```
Data Sources
    │
    ├─────────────┬──────────────┐
    │             │              │
Batch Layer   Speed Layer   Serving Layer
    │             │              │
    ▼             ▼              ▼
Historical    Real-time     Query Results
Processing    Processing    
    │             │              
    └──────┬──────┘
           ▼
    Combined Views
```

### Kappa Architecture

```
Data Sources → Stream Processing → Serving Layer
                      │
                      ▼
                Data Storage
```

### Batch Processing Services

### AWS EMR (Elastic MapReduce)

**Cluster Setup and Spark Job**
```python
import boto3

emr = boto3.client('emr', region_name='us-east-1')

# Create EMR cluster
def create_cluster():
    response = emr.run_job_flow(
        Name='analysis-cluster',
        ReleaseLabel='emr-6.9.0',
        Applications=[
            {'Name': 'Spark'},
            {'Name': 'Hadoop'},
            {'Name': 'Hive'},
            {'Name': 'Presto'}
        ],
        Instances={
            'InstanceGroups': [
                {
                    'Name': 'Master',
                    'Market': 'ON_DEMAND',
                    'InstanceRole': 'MASTER',
                    'InstanceType': 'm5.xlarge',
                    'InstanceCount': 1
                },
                {
                    'Name': 'Core',
                    'Market': 'ON_DEMAND',
                    'InstanceRole': 'CORE',
                    'InstanceType': 'm5.xlarge',
                    'InstanceCount': 2
                },
                {
                    'Name': 'Task',
                    'Market': 'SPOT',  # Save costs with spot instances
                    'InstanceRole': 'TASK',
                    'InstanceType': 'm5.xlarge',
                    'InstanceCount': 3,
                    'BidPrice': '0.10'
                }
            ],
            'Ec2KeyName': 'my-key',
            'KeepJobFlowAliveWhenNoSteps': True,
            'TerminationProtected': False,
            'Ec2SubnetId': 'subnet-xxxxx'
        },
        JobFlowRole='EMR_EC2_DefaultRole',
        ServiceRole='EMR_DefaultRole',
        BootstrapActions=[
            {
                'Name': 'Install dependencies',
                'ScriptBootstrapAction': {
                    'Path': 's3://my-bucket/bootstrap.sh'
                }
            }
        ],
        Configurations=[
            {
                'Classification': 'spark-defaults',
                'Properties': {
                    'spark.executor.memory': '8g',
                    'spark.executor.cores': '4',
                    'spark.driver.memory': '4g'
                }
            }
        ]
    )
    
    return response['JobFlowId']

# Submit Spark job
def submit_spark_job(cluster_id):
    response = emr.add_job_flow_steps(
        JobFlowId=cluster_id,
        Steps=[
            {
                'Name': 'Process logs',
                'ActionOnFailure': 'CONTINUE',
                'HadoopJarStep': {
                    'Jar': 'command-runner.jar',
                    'Args': [
                        'spark-submit',
                        '--deploy-mode', 'cluster',
                        '--master', 'yarn',
                        '--conf', 'spark.sql.shuffle.partitions=200',
                        's3://my-bucket/jobs/process_logs.py',
                        '--input', 's3://my-bucket/logs/',
                        '--output', 's3://my-bucket/processed/'
                    ]
                }
            }
        ]
    )
    
    return response['StepIds']

# PySpark job (process_logs.py)
from pyspark.sql import SparkSession
from pyspark.sql.functions import *

spark = SparkSession.builder.appName("LogProcessing").getOrCreate()

# Read data
df = spark.read.json("s3://my-bucket/logs/*.json")

# Process data
processed = df \
    .filter(col("status") == 200) \
    .groupBy("user_id", window(col("timestamp"), "1 hour")) \
    .agg(
        count("*").alias("request_count"),
        avg("response_time").alias("avg_response_time"),
        max("response_time").alias("max_response_time")
    )

# Write results
processed.write \
    .partitionBy("window") \
    .parquet("s3://my-bucket/processed/")

spark.stop()
```

### Azure HDInsight

**Create HDInsight Cluster**
```python
from azure.mgmt.hdinsight import HDInsightManagementClient
from azure.mgmt.hdinsight.models import *

hdinsight_client = HDInsightManagementClient(credentials, subscription_id)

# Define cluster configuration
cluster_params = ClusterCreateParametersExtended(
    location='East US',
    tags={'environment': 'production'},
    properties=ClusterCreateProperties(
        cluster_version='4.0',
        os_type=OSType.linux,
        tier=Tier.standard,
        cluster_definition=ClusterDefinition(
            kind='Spark',
            configurations={
                'gateway': {
                    'restAuthCredential.isEnabled': True,
                    'restAuthCredential.username': 'admin',
                    'restAuthCredential.password': 'Password123!'
                }
            }
        ),
        compute_profile=ComputeProfile(
            roles=[
                Role(
                    name='headnode',
                    target_instance_count=2,
                    hardware_profile=HardwareProfile(
                        vm_size='Standard_D12_v2'
                    ),
                    os_profile=OsProfile(
                        linux_operating_system_profile=LinuxOperatingSystemProfile(
                            username='sshuser',
                            password='Password123!'
                        )
                    )
                ),
                Role(
                    name='workernode',
                    target_instance_count=4,
                    hardware_profile=HardwareProfile(
                        vm_size='Standard_D13_v2'
                    ),
                    os_profile=OsProfile(
                        linux_operating_system_profile=LinuxOperatingSystemProfile(
                            username='sshuser',
                            password='Password123!'
                        )
                    )
                )
            ]
        ),
        storage_profile=StorageProfile(
            storageaccounts=[
                StorageAccount(
                    name='mystorageaccount.blob.core.windows.net',
                    is_default=True,
                    container='hdinsight',
                    key='storage-account-key'
                )
            ]
        )
    )
)

# Create cluster
cluster = hdinsight_client.clusters.begin_create(
    resource_group_name='my-rg',
    cluster_name='my-spark-cluster',
    parameters=cluster_params
).result()
```

### Google Cloud Dataproc

**Create and Manage Dataproc Cluster**
```python
from google.cloud import dataproc_v1

# Initialize clients
cluster_client = dataproc_v1.ClusterControllerClient(
    client_options={'api_endpoint': 'us-central1-dataproc.googleapis.com:443'}
)

job_client = dataproc_v1.JobControllerClient(
    client_options={'api_endpoint': 'us-central1-dataproc.googleapis.com:443'}
)

# Create cluster
def create_dataproc_cluster(project_id, region, cluster_name):
    cluster = {
        'project_id': project_id,
        'cluster_name': cluster_name,
        'config': {
            'master_config': {
                'num_instances': 1,
                'machine_type_uri': 'n1-standard-4',
                'disk_config': {
                    'boot_disk_size_gb': 500
                }
            },
            'worker_config': {
                'num_instances': 2,
                'machine_type_uri': 'n1-standard-4',
                'disk_config': {
                    'boot_disk_size_gb': 500
                }
            },
            'secondary_worker_config': {
                'num_instances': 2,
                'is_preemptible': True  # Save costs
            },
            'software_config': {
                'image_version': '2.0-debian10',
                'properties': {
                    'spark:spark.executor.memory': '8g',
                    'spark:spark.executor.cores': '4'
                }
            },
            'initialization_actions': [
                {
                    'executable_file': 'gs://my-bucket/init.sh'
                }
            ],
            'lifecycle_config': {
                'idle_delete_ttl': {'seconds': 1800}  # Auto-delete after 30 min idle
            }
        }
    }
    
    operation = cluster_client.create_cluster(
        request={
            'project_id': project_id,
            'region': region,
            'cluster': cluster
        }
    )
    
    result = operation.result()
    print(f'Cluster created: {result.cluster_name}')
    return result

# Submit Spark job
def submit_pyspark_job(project_id, region, cluster_name):
    job = {
        'placement': {
            'cluster_name': cluster_name
        },
        'pyspark_job': {
            'main_python_file_uri': 'gs://my-bucket/jobs/process_data.py',
            'args': [
                '--input', 'gs://my-bucket/input/',
                '--output', 'gs://my-bucket/output/'
            ],
            'jar_file_uris': ['gs://spark-lib/bigquery/spark-bigquery-latest.jar'],
            'properties': {
                'spark.executor.instances': '4',
                'spark.executor.memory': '8g'
            }
        }
    }
    
    operation = job_client.submit_job_as_operation(
        request={
            'project_id': project_id,
            'region': region,
            'job': job
        }
    )
    
    response = operation.result()
    print(f'Job finished: {response.status.state.name}')
    return response

# Usage
cluster = create_dataproc_cluster('my-project', 'us-central1', 'analytics-cluster')
job = submit_pyspark_job('my-project', 'us-central1', 'analytics-cluster')
```

### Stream Processing

### AWS Kinesis

**Complete Streaming Pipeline**
```python
import boto3
import json
from datetime import datetime

kinesis = boto3.client('kinesis')
firehose = boto3.client('firehose')

# 1. Produce to Kinesis Stream
def put_record(stream_name, data):
    """Put record into Kinesis stream"""
    response = kinesis.put_record(
        StreamName=stream_name,
        Data=json.dumps(data),
        PartitionKey=str(data.get('user_id', 'default'))
    )
    return response

# 2. Batch put records
def put_records_batch(stream_name, records):
    """Put multiple records efficiently"""
    kinesis_records = [
        {
            'Data': json.dumps(record),
            'PartitionKey': str(record.get('user_id', 'default'))
        }
        for record in records
    ]
    
    response = kinesis.put_records(
        StreamName=stream_name,
        Records=kinesis_records
    )
    
    return response

# 3. Consumer using Lambda
def lambda_handler(event, context):
    """Process Kinesis records in Lambda"""
    
    for record in event['Records']:
        # Decode data
        payload = json.loads(
            base64.b64decode(record['kinesis']['data']).decode('utf-8')
        )
        
        # Process data
        processed = process_event(payload)
        
        # Store in DynamoDB
        dynamodb = boto3.resource('dynamodb')
        table = dynamodb.Table('ProcessedEvents')
        table.put_item(Item=processed)
    
    return {'statusCode': 200}

# 4. Kinesis Analytics Application
analytics_sql = """
CREATE OR REPLACE STREAM "DESTINATION_STREAM" (
    user_id INTEGER,
    event_count BIGINT,
    window_start TIMESTAMP,
    window_end TIMESTAMP
);

CREATE OR REPLACE PUMP "STREAM_PUMP" AS 
INSERT INTO "DESTINATION_STREAM"
SELECT STREAM 
    user_id,
    COUNT(*) as event_count,
    STEP("SOURCE_STREAM".ROWTIME BY INTERVAL '1' MINUTE) as window_start,
    STEP("SOURCE_STREAM".ROWTIME BY INTERVAL '1' MINUTE) + INTERVAL '1' MINUTE as window_end
FROM "SOURCE_STREAM"
GROUP BY 
    user_id,
    STEP("SOURCE_STREAM".ROWTIME BY INTERVAL '1' MINUTE);
"""

# 5. Kinesis Firehose for S3/Redshift
def create_delivery_stream():
    """Create Firehose delivery stream"""
    response = firehose.create_delivery_stream(
        DeliveryStreamName='events-to-s3',
        DeliveryStreamType='KinesisStreamAsSource',
        KinesisStreamSourceConfiguration={
            'KinesisStreamARN': 'arn:aws:kinesis:region:account:stream/events',
            'RoleARN': 'arn:aws:iam::account:role/FirehoseRole'
        },
        ExtendedS3DestinationConfiguration={
            'RoleARN': 'arn:aws:iam::account:role/FirehoseRole',
            'BucketARN': 'arn:aws:s3:::my-bucket',
            'Prefix': 'events/',
            'BufferingHints': {
                'SizeInMBs': 5,
                'IntervalInSeconds': 300
            },
            'CompressionFormat': 'GZIP',
            'DataFormatConversionConfiguration': {
                'Enabled': True,
                'SchemaConfiguration': {
                    'DatabaseName': 'events_db',
                    'TableName': 'events',
                    'Region': 'us-east-1',
                    'RoleARN': 'arn:aws:iam::account:role/FirehoseRole'
                },
                'OutputFormatConfiguration': {
                    'Serializer': {
                        'ParquetSerDe': {}
                    }
                }
            }
        }
    )
    return response
```

### Azure Event Hubs + Stream Analytics

**Event Hub Producer** ```csharp
using Azure.Messaging.EventHubs;
using Azure.Messaging.EventHubs.Producer;

public class EventHubProducer
{
    private EventHubProducerClient producerClient;
    
    public EventHubProducer(string connectionString, string eventHubName)
    {
        producerClient = new EventHubProducerClient(
            connectionString,
            eventHubName
        );
    }
    
    public async Task SendEventsAsync(IEnumerable<object> events)
    {
        using EventDataBatch eventBatch = await producerClient.CreateBatchAsync();
        
        foreach (var eventData in events)
        {
            string json = JsonSerializer.Serialize(eventData);
            
            if (!eventBatch.TryAdd(new EventData(Encoding.UTF8.GetBytes(json))))
            {
                // Batch is full, send and create new batch
                await producerClient.SendAsync(eventBatch);
                eventBatch.Clear();
                eventBatch.TryAdd(new EventData(Encoding.UTF8.GetBytes(json)));
            }
        }
        
        if (eventBatch.Count > 0)
        {
            await producerClient.SendAsync(eventBatch);
        }
    }
}
```

**Stream Analytics Query**
```sql
-- Real-time aggregation
SELECT
    UserId,
    EventType,
    COUNT(*) AS EventCount,
    AVG(Value) AS AvgValue,
    System.Timestamp() AS WindowEnd
INTO
    [OutputPowerBI]
FROM
    [InputEventHub]
TIMESTAMP BY EventTime
GROUP BY
    UserId,
    EventType,
    TumblingWindow(minute, 5)

-- Anomaly detection
SELECT
    UserId,
    Value,
    AnomalyDetection_SpikeAndDip(Value, 95, 120, 'spikesanddips')
        OVER(LIMIT DURATION(hour, 1)) AS AnomalyScore
INTO
    [OutputAlerts]
FROM
    [InputEventHub]
TIMESTAMP BY EventTime
WHERE
    AnomalyDetection_SpikeAndDip(Value, 95, 120, 'spikesanddips')
        OVER(LIMIT DURATION(hour, 1)) IS NOT NULL

-- Join with reference data
SELECT
    e.UserId,
    e.EventType,
    r.UserTier,
    r.Region
INTO
    [OutputEnriched]
FROM
    [InputEventHub] e
TIMESTAMP BY EventTime
JOIN
    [RefDataBlob] r
ON
    e.UserId = r.UserId
```

### Google Cloud Pub/Sub + Dataflow

**Pub/Sub Publisher**
```python
from google.cloud import pubsub_v1
import json

publisher = pubsub_v1.PublisherClient()
topic_path = publisher.topic_path('my-project', 'events')

def publish_message(data):
    """Publish message to Pub/Sub"""
    message_bytes = json.dumps(data).encode('utf-8')
    
    # Publish with attributes
    future = publisher.publish(
        topic_path,
        message_bytes,
        event_type=data.get('type'),
        source='app'
    )
    
    message_id = future.result()
    return message_id

def publish_batch(messages):
    """Publish messages in batch"""
    futures = []
    
    for message in messages:
        message_bytes = json.dumps(message).encode('utf-8')
        future = publisher.publish(topic_path, message_bytes)
        futures.append(future)
    
    # Wait for all to complete
    message_ids = [future.result() for future in futures]
    return message_ids
```

**Dataflow Pipeline (Apache Beam)**
```python
import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions
from apache_beam.io.gcp.pubsub import ReadFromPubSub
from apache_beam.io.gcp.bigquery import WriteToBigQuery

class ParseEvent(beam.DoFn):
    def process(self, element):
        import json
        data = json.loads(element.decode('utf-8'))
        
        # Add processing time
        data['processing_time'] = beam.utils.timestamp.Timestamp.now().to_utc_datetime()
        
        yield data

class CalculateMetrics(beam.DoFn):
    def process(self, element):
        user_id = element[0]
        events = element[1]
        
        metrics = {
            'user_id': user_id,
            'event_count': len(events),
            'total_value': sum(e.get('value', 0) for e in events),
            'avg_value': sum(e.get('value', 0) for e in events) / len(events)
        }
        
        yield metrics

def run():
    options = PipelineOptions(
        streaming=True,
        project='my-project',
        region='us-central1',
        runner='DataflowRunner'
    )
    
    with beam.Pipeline(options=options) as pipeline:
        # Read from Pub/Sub
        events = (
            pipeline
            | 'Read from Pub/Sub' >> ReadFromPubSub(
                subscription='projects/my-project/subscriptions/events-sub'
            )
            | 'Parse' >> beam.ParDo(ParseEvent())
        )
        
        # Windowing and aggregation
        windowed_metrics = (
            events
            | 'Window' >> beam.WindowInto(
                beam.window.FixedWindows(60)  # 1-minute windows
            )
            | 'Key by User' >> beam.Map(lambda x: (x['user_id'], x))
            | 'Group' >> beam.GroupByKey()
            | 'Calculate Metrics' >> beam.ParDo(CalculateMetrics())
        )
        
        # Write to BigQuery
        windowed_metrics | 'Write to BigQuery' >> WriteToBigQuery(
            table='my-project:analytics.user_metrics',
            schema='user_id:STRING,event_count:INTEGER,total_value:FLOAT,avg_value:FLOAT',
            write_disposition=beam.io.BigQueryDisposition.WRITE_APPEND
        )
        
        # Side output for alerts
        (events
            | 'Filter High Value' >> beam.Filter(lambda x: x.get('value', 0) > 1000)
            | 'Write Alerts' >> beam.io.WriteToPubSub(
                'projects/my-project/topics/high-value-alerts'
            )
        )

if __name__ == '__main__':
    run()
```

### Data Warehousing

### AWS Redshift

```python
import psycopg2

# Connect to Redshift
conn = psycopg2.connect(
    host='redshift-cluster.xxx.us-east-1.redshift.amazonaws.com',
    port=5439,
    database='analytics',
    user='admin',
    password='password'
)

cursor = conn.cursor()

# Create table optimized for analytics
cursor.execute("""
    CREATE TABLE IF NOT EXISTS user_events (
        event_id BIGINT IDENTITY(1,1),
        user_id INTEGER,
        event_type VARCHAR(50),
        event_time TIMESTAMP,
        value DECIMAL(10,2)
    )
    DISTKEY(user_id)
    SORTKEY(event_time);
""")

# Load data from S3
cursor.execute("""
    COPY user_events
    FROM 's3://my-bucket/events/'
    IAM_ROLE 'arn:aws:iam::account:role/RedshiftRole'
    FORMAT AS PARQUET;
""")

# Analytical query
cursor.execute("""
    SELECT 
        user_id,
        DATE_TRUNC('day', event_time) as day,
        COUNT(*) as event_count,
        SUM(value) as total_value
    FROM user_events
    WHERE event_time >= DATEADD(day, -30, GETDATE())
    GROUP BY user_id, DATE_TRUNC('day', event_time)
    ORDER BY day DESC, total_value DESC;
""")

results = cursor.fetchall()
conn.close()
```

### Google BigQuery

```python
from google.cloud import bigquery

client = bigquery.Client()

# Query with  SQL
query = """
    SELECT
        user_id,
        DATE(event_time) as day,
        COUNT(*) as event_count,
        SUM(value) as total_value
    FROM `my-project.analytics.user_events`
    WHERE event_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
    GROUP BY user_id, day
    ORDER BY day DESC, total_value DESC
    LIMIT 100
"""

query_job = client.query(query)

for row in query_job:
    print(f"{row.user_id}: {row.event_count} events, ${row.total_value}")

# Stream inserts
rows_to_insert = [
    {"user_id": 123, "event_type": "purchase", "value": 99.99},
    {"user_id": 456, "event_type": "click", "value": 0}
]

errors = client.insert_rows_json(
    'my-project.analytics.user_events',
    rows_to_insert
)

if errors:
    print(f"Errors: {errors}")
```

### Key Takeaways

1. **Batch processing**: EMR, HDInsight, Dataproc for large-scale data processing
2. **Stream processing**: Kinesis, Event Hubs, Pub/Sub for real-time data
3. **Data warehousing**: Redshift, Synapse, BigQuery for analytics
4. **Choose based on**: Data volume, latency requirements, existing infrastructure
5. **Cost optimization**: Use spot/preemptible instances, auto-scaling, data lifecycle policies
6. **Integration**: All platforms integrate with their respective cloud ecosystems

### Next Steps

- Explore data lakes and lakehouse architectures
- Learn about real-time stream processing patterns
- Study data pipeline orchestration

---

## Data Lakes and Warehouses

# Data Lakes and Warehouses

### Overview

Data lakes store raw data in its native format, while data warehouses organize data for analytical queries. Modern cloud platforms are blurring these lines with lakehouse architectures that combine the best of both worlds.

### Data Lake vs Data Warehouse

| Aspect | Data Lake | Data Warehouse |
|--------|-----------|----------------|
| **Data Type** | Raw, unstructured, semi-structured | Structured, processed |
| **Schema** | Schema-on-read | Schema-on-write |
| **Users** | Data scientists, engineers | Business analysts |
| **Processing** | Big data analytics, ML | SQL queries, BI |
| **Storage Cost** | Lower (object storage) | Higher (optimized compute/storage) |
| **Query Performance** | Variable | Optimized |

### Data Lake Architecture

### AWS Data Lake

**S3-based Data Lake**
```python
import boto3
import json
from datetime import datetime

s3 = boto3.client('s3')
glue = boto3.client('glue')

class DataLake:
    def __init__(self, bucket_name, database_name):
        self.bucket = bucket_name
        self.database = database_name
    
    def ingest_data(self, data, data_type, partition_keys=None):
        """
        Ingest data into data lake with partitioning
        """
        # Create path structure
        year = datetime.now().year
        month = datetime.now().month
        day = datetime.now().day
        
        path = f"{data_type}/year={year}/month={month:02d}/day={day:02d}/"
        
        # Add custom partitions if provided
        if partition_keys:
            for key, value in partition_keys.items():
                path += f"{key}={value}/"
        
        # Generate filename
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        filename = f"{path}data_{timestamp}.json"
        
        # Upload to S3
        s3.put_object(
            Bucket=self.bucket,
            Key=filename,
            Body=json.dumps(data),
            Metadata={
                'ingestion_time': datetime.now().isoformat(),
                'data_type': data_type
            }
        )
        
        return filename
    
    def create_glue_table(self, table_name, schema, location):
        """
        Create Glue Data Catalog table for querying with Athena
        """
        response = glue.create_table(
            DatabaseName=self.database,
            TableInput={
                'Name': table_name,
                'StorageDescriptor': {
                    'Columns': schema,
                    'Location': f's3://{self.bucket}/{location}/',
                    'InputFormat': 'org.apache.hadoop.mapred.TextInputFormat',
                    'OutputFormat': 'org.apache.hadoop.hive.ql.io.HiveIgnoreKeyTextOutputFormat',
                    'SerdeInfo': {
                        'SerializationLibrary': 'org.openx.data.jsonserde.JsonSerDe'
                    }
                },
                'PartitionKeys': [
                    {'Name': 'year', 'Type': 'int'},
                    {'Name': 'month', 'Type': 'int'},
                    {'Name': 'day', 'Type': 'int'}
                ],
                'TableType': 'EXTERNAL_TABLE'
            }
        )
        
        return response
    
    def add_partition(self, table_name, year, month, day):
        """
        Add partition to Glue table
        """
        location = f's3://{self.bucket}/events/year={year}/month={month:02d}/day={day:02d}/'
        
        response = glue.create_partition(
            DatabaseName=self.database,
            TableName=table_name,
            PartitionInput={
                'Values': [str(year), str(month), str(day)],
                'StorageDescriptor': {
                    'Location': location,
                    'InputFormat': 'org.apache.hadoop.mapred.TextInputFormat',
                    'OutputFormat': 'org.apache.hadoop.hive.ql.io.HiveIgnoreKeyTextOutputFormat',
                    'SerdeInfo': {
                        'SerializationLibrary': 'org.openx.data.jsonserde.JsonSerDe'
                    }
                }
            }
        )
        
        return response

# Usage
lake = DataLake('my-data-lake', 'analytics_db')

# Ingest data
events = [
    {'user_id': 123, 'event': 'purchase', 'value': 99.99},
    {'user_id': 456, 'event': 'click', 'value': 0}
]

lake.ingest_data(events, 'events', {'region': 'us-east'})

# Create table for querying
schema = [
    {'Name': 'user_id', 'Type': 'int'},
    {'Name': 'event', 'Type': 'string'},
    {'Name': 'value', 'Type': 'double'}
]

lake.create_glue_table('events', schema, 'events')
```

**Query with Athena**
```python
import time

athena = boto3.client('athena')

def query_data_lake(query, database, output_location):
    """
    Query data lake using Athena
    """
    # Start query execution
    response = athena.start_query_execution(
        QueryString=query,
        QueryExecutionContext={'Database': database},
        ResultConfiguration={'OutputLocation': output_location}
    )
    
    query_execution_id = response['QueryExecutionId']
    
    # Wait for query to complete
    while True:
        result = athena.get_query_execution(
            QueryExecutionId=query_execution_id
        )
        
        state = result['QueryExecution']['Status']['State']
        
        if state in ['SUCCEEDED', 'FAILED', 'CANCELLED']:
            break
        
        time.sleep(1)
    
    if state == 'SUCCEEDED':
        # Get results
        results = athena.get_query_results(
            QueryExecutionId=query_execution_id
        )
        return results
    else:
        raise Exception(f"Query failed: {state}")

# Example query
sql = """
SELECT 
    user_id,
    COUNT(*) as event_count,
    SUM(value) as total_value
FROM events
WHERE year = 2024 AND month = 1
GROUP BY user_id
ORDER BY total_value DESC
LIMIT 100
"""

results = query_data_lake(
    sql,
    'analytics_db',
    's3://my-bucket/athena-results/'
)
```

### Azure Data Lake Storage (ADLS)

**ADLS Gen2 with Databricks**
```python
from pyspark.sql import SparkSession

# Configure Spark to access ADLS Gen2
spark = SparkSession.builder \
    .appName("DataLakeAnalysis") \
    .config("fs.azure.account.key.mystorageaccount.dfs.core.windows.net", 
            "storage-account-key") \
    .getOrCreate()

# Read data from ADLS
df = spark.read \
    .format("parquet") \
    .load("abfss://container@mystorageaccount.dfs.core.windows.net/data/events/")

# Data processing
from pyspark.sql.functions import *

processed = df \
    .filter(col("year") == 2024) \
    .groupBy("user_id") \
    .agg(
        count("*").alias("event_count"),
        sum("value").alias("total_value"),
        avg("value").alias("avg_value")
    ) \
    .orderBy(desc("total_value"))

# Write back to ADLS
processed.write \
    .mode("overwrite") \
    .partitionBy("year", "month") \
    .parquet("abfss://container@mystorageaccount.dfs.core.windows.net/analytics/user_summary/")

# Register as table for SQL queries
processed.createOrReplaceTempView("user_summary")

# SQL query
result = spark.sql("""
    SELECT *
    FROM user_summary
    WHERE total_value > 1000
    ORDER BY event_count DESC
""")

result.show()
```

**ADLS Access Control**
```python
from azure.storage.filedatalake import DataLakeServiceClient
from azure.identity import DefaultAzureCredential

# Authenticate using Azure AD
credential = DefaultAzureCredential()
service_client = DataLakeServiceClient(
    account_url="https://mystorageaccount.dfs.core.windows.net",
    credential=credential
)

# Set ACLs
file_system_client = service_client.get_file_system_client("container")
directory_client = file_system_client.get_directory_client("sensitive-data")

# Set access control list
acl = "user::rwx,group::r-x,other::---"
directory_client.set_access_control(acl=acl)

# Set ACL recursively
directory_client.set_access_control_recursive(acl=acl)
```

### Google Cloud Storage Data Lake

**GCS with BigQuery External Tables**
```python
from google.cloud import bigquery
from google.cloud import storage

# Create external table pointing to GCS
client = bigquery.Client()

# Define external data configuration
external_config = bigquery.ExternalConfig("PARQUET")
external_config.source_uris = [
    "gs://my-data-lake/events/year=2024/month=01/*"
]
external_config.autodetect = True

# Hive partitioning
hive_partitioning = bigquery.HivePartitioningOptions()
hive_partitioning.mode = "AUTO"
hive_partitioning.source_uri_prefix = "gs://my-data-lake/events/"
external_config.hive_partitioning = hive_partitioning

# Create table
table = bigquery.Table("my-project.analytics.events")
table.external_data_configuration = external_config

table = client.create_table(table)
print(f"Created external table {table.table_id}")

# Query the external table
query = """
    SELECT 
        user_id,
        COUNT(*) as event_count,
        SUM(value) as total_value
    FROM `my-project.analytics.events`
    WHERE year = 2024 AND month = 1
    GROUP BY user_id
    ORDER BY total_value DESC
    LIMIT 100
"""

query_job = client.query(query)
results = query_job.result()

for row in results:
    print(f"User {row.user_id}: {row.event_count} events, ${row.total_value}")
```

### Data Warehouse Architecture

### AWS Redshift

**Optimized Table Design**
```sql
-- Fact table with distribution and sort keys
CREATE TABLE sales_fact (
    sale_id BIGINT IDENTITY(1,1),
    product_id INTEGER,
    customer_id INTEGER,
    sale_date DATE,
    quantity INTEGER,
    amount DECIMAL(10,2)
)
DISTSTYLE KEY
DISTKEY (customer_id)  -- Distribute by customer for JOIN optimization
SORTKEY (sale_date);    -- Sort by date for time-series queries

-- Dimension table replicated to all nodes
CREATE TABLE customers (
    customer_id INTEGER,
    customer_name VARCHAR(100),
    region VARCHAR(50),
    tier VARCHAR(20)
)
DISTSTYLE ALL;  -- Small dimension table, replicate everywhere

-- Load data efficiently
COPY sales_fact
FROM 's3://my-bucket/sales/'
IAM_ROLE 'arn:aws:iam::account:role/RedshiftRole'
FORMAT AS PARQUET
COMPUPDATE ON
STATUPDATE ON;

-- Vacuum and analyze
VACUUM DELETE ONLY sales_fact;
ANALYZE sales_fact;

-- Materialized view for common aggregations
CREATE MATERIALIZED VIEW daily_sales AS
SELECT 
    sale_date,
    product_id,
    SUM(quantity) as total_quantity,
    SUM(amount) as total_amount
FROM sales_fact
GROUP BY sale_date, product_id;

-- Refresh materialized view
REFRESH MATERIALIZED VIEW daily_sales;
```

**Redshift Spectrum - Query S3 directly**
```sql
-- Create external schema
CREATE EXTERNAL SCHEMA spectrum_schema
FROM DATA CATALOG
DATABASE 'analytics_db'
IAM_ROLE 'arn:aws:iam::account:role/RedshiftSpectrumRole'
CREATE EXTERNAL DATABASE IF NOT EXISTS;

-- Create external table
CREATE EXTERNAL TABLE spectrum_schema.historical_sales (
    sale_id BIGINT,
    product_id INTEGER,
    amount DECIMAL(10,2)
)
PARTITIONED BY (year INTEGER, month INTEGER)
STORED AS PARQUET
LOCATION 's3://my-bucket/historical-sales/';

-- Add partitions
ALTER TABLE spectrum_schema.historical_sales
ADD PARTITION (year=2023, month=1)
LOCATION 's3://my-bucket/historical-sales/year=2023/month=01/';

-- Query combines Redshift and S3 data
SELECT 
    r.sale_date,
    r.product_id,
    SUM(r.amount) as recent_sales,
    SUM(h.amount) as historical_sales
FROM sales_fact r
LEFT JOIN spectrum_schema.historical_sales h
    ON r.product_id = h.product_id
WHERE r.sale_date >= '2024-01-01'
GROUP BY r.sale_date, r.product_id;
```

### Azure Synapse Analytics

**Dedicated SQL Pool**
```sql
-- Create table with hash distribution
CREATE TABLE [dbo].[FactSales]
(
    [SaleKey] BIGINT NOT NULL,
    [ProductKey] INT NOT NULL,
    [CustomerKey] INT NOT NULL,
    [OrderDateKey] INT NOT NULL,
    [Quantity] INT NOT NULL,
    [Amount] DECIMAL(10,2) NOT NULL
)
WITH
(
    DISTRIBUTION = HASH([CustomerKey]),
    CLUSTERED COLUMNSTORE INDEX
);

-- Round-robin distribution for staging
CREATE TABLE [dbo].[StageSales]
(
    [SaleData] NVARCHAR(MAX)
)
WITH
(
    DISTRIBUTION = ROUND_ROBIN,
    HEAP
);

-- Load from ADLS Gen2
COPY INTO [dbo].[FactSales]
FROM 'https://mystorageaccount.dfs.core.windows.net/data/sales/*.parquet'
WITH
(
    FILE_TYPE = 'PARQUET',
    CREDENTIAL = (IDENTITY = 'Managed Identity')
);

-- Create statistics
CREATE STATISTICS stats_customer ON [dbo].[FactSales] ([CustomerKey]);
CREATE STATISTICS stats_date ON [dbo].[FactSales] ([OrderDateKey]);

-- Materialized view
CREATE MATERIALIZED VIEW [dbo].[mv_DailySales]
WITH (DISTRIBUTION = HASH([OrderDateKey]))
AS
SELECT 
    OrderDateKey,
    ProductKey,
    SUM(Quantity) AS TotalQuantity,
    SUM(Amount) AS TotalAmount
FROM [dbo].[FactSales]
GROUP BY OrderDateKey, ProductKey;
```

**PolyBase - Query across systems**
```sql
-- Create external data source
CREATE EXTERNAL DATA SOURCE AzureDataLake
WITH (
    TYPE = HADOOP,
    LOCATION = 'abfss://container@mystorageaccount.dfs.core.windows.net',
    CREDENTIAL = AzureStorageCredential
);

-- Create external file format
CREATE EXTERNAL FILE FORMAT ParquetFormat
WITH (
    FORMAT_TYPE = PARQUET,
    DATA_COMPRESSION = 'org.apache.hadoop.io.compress.SnappyCodec'
);

-- Create external table
CREATE EXTERNAL TABLE [ext].[HistoricalSales]
(
    [SaleKey] BIGINT,
    [ProductKey] INT,
    [Amount] DECIMAL(10,2)
)
WITH (
    LOCATION = '/historical-sales/',
    DATA_SOURCE = AzureDataLake,
    FILE_FORMAT = ParquetFormat
);

-- Query combines SQL Pool and Data Lake
SELECT 
    f.OrderDateKey,
    f.ProductKey,
    SUM(f.Amount) AS CurrentSales,
    SUM(h.Amount) AS HistoricalSales
FROM [dbo].[FactSales] f
LEFT JOIN [ext].[HistoricalSales] h
    ON f.ProductKey = h.ProductKey
GROUP BY f.OrderDateKey, f.ProductKey;
```

### Google BigQuery

**Partitioned and Clustered Tables**
```sql
-- Create partitioned table
CREATE OR REPLACE TABLE `my-project.analytics.sales`
(
    sale_id INT64,
    product_id INT64,
    customer_id INT64,
    sale_timestamp TIMESTAMP,
    quantity INT64,
    amount NUMERIC
)
PARTITION BY DATE(sale_timestamp)
CLUSTER BY customer_id, product_id
OPTIONS(
    partition_expiration_days=365,
    require_partition_filter=true
);

-- Insert data
INSERT INTO `my-project.analytics.sales`
SELECT *
FROM `my-project.staging.sales_raw`
WHERE DATE(sale_timestamp) = CURRENT_DATE();

-- Efficient query using partition pruning
SELECT 
    DATE(sale_timestamp) as sale_date,
    product_id,
    SUM(quantity) as total_quantity,
    SUM(amount) as total_amount
FROM `my-project.analytics.sales`
WHERE DATE(sale_timestamp) BETWEEN '2024-01-01' AND '2024-01-31'
GROUP BY DATE(sale_timestamp), product_id;

-- Materialized view (automatically refreshed)
CREATE MATERIALIZED VIEW `my-project.analytics.daily_sales_summary`
AS
SELECT 
    DATE(sale_timestamp) as sale_date,
    product_id,
    customer_id,
    SUM(quantity) as total_quantity,
    SUM(amount) as total_amount
FROM `my-project.analytics.sales`
GROUP BY sale_date, product_id, customer_id;

-- Query federated data from GCS
SELECT *
FROM EXTERNAL_QUERY(
    'my-connection',
    '''SELECT * FROM historical_sales WHERE year = 2023'''
);
```

### Lakehouse Architecture (Delta Lake)

**Delta Lake on Databricks**
```python
from delta.tables import DeltaTable
from pyspark.sql.functions import *

# Create Delta table
df.write \
    .format("delta") \
    .partitionBy("year", "month") \
    .mode("overwrite") \
    .save("/mnt/delta/sales")

# Register as table
spark.sql("""
    CREATE TABLE sales
    USING DELTA
    LOCATION '/mnt/delta/sales'
""")

# ACID transactions - Upsert (Merge)
deltaTable = DeltaTable.forPath(spark, "/mnt/delta/sales")

deltaTable.alias("target").merge(
    updates.alias("source"),
    "target.sale_id = source.sale_id"
).whenMatchedUpdate(set={
    "quantity": "source.quantity",
    "amount": "source.amount"
}).whenNotMatchedInsert(values={
    "sale_id": "source.sale_id",
    "product_id": "source.product_id",
    "quantity": "source.quantity",
    "amount": "source.amount"
}).execute()

# Time travel
df_yesterday = spark.read \
    .format("delta") \
    .option("versionAsOf", 1) \
    .load("/mnt/delta/sales")

# Or by timestamp
df_yesterday = spark.read \
    .format("delta") \
    .option("timestampAsOf", "2024-01-01") \
    .load("/mnt/delta/sales")

# Vacuum old versions
deltaTable.vacuum(168)  # Keep 7 days of history

# Optimize (compaction)
deltaTable.optimize().executeCompaction()

# Z-ordering for better performance
deltaTable.optimize().executeZOrderBy("customer_id", "product_id")
```

### Best Practices

### Data Lake
1. **Organize by domain/subject area**
2. **Partition by date** for time-series data
3. **Use columnar formats** (Parquet, ORC) for better compression and query performance
4. **Implement data lifecycle policies** to archive/delete old data
5. **Catalog your data** (AWS Glue, Azure Purview, Google Data Catalog)

### Data Warehouse
1. **Choose appropriate distribution keys** to minimize data movement
2. **Use sort keys** for range-based queries
3. **Create statistics** for query optimization
4. **Leverage materialized views** for common aggregations
5. **Partition large tables** by date or other high-cardinality columns

### Key Takeaways

1. **Data lakes** store raw data cheaply, schema-on-read
2. **Data warehouses** optimize for analytical queries, schema-on-write
3. **Lakehouse** combines flexibility of lakes with performance of warehouses
4. **Cloud platforms** offer both options with seamless integration
5. **Consider**: query patterns, data volume, cost, governance needs
6. **Modern trend**: Lakehouse architecture (Delta Lake, Iceberg, Hudi)

### Next Steps

- Explore real-time stream processing
- Learn about data mesh architectures
- Study data governance and cataloging

---

## Real-time Stream Processing

# Real-time Stream Processing

### Overview

Real-time stream processing enables immediate action on data as it arrives. This lesson covers stream processing concepts, architectures, and implementation across major cloud platforms.

### Stream Processing Concepts

### Key Characteristics

1. **Low Latency**: Process data within milliseconds to seconds
2. **Continuous Processing**: Handle unbounded data streams
3. **Fault Tolerance**: Recover from failures without data loss
4. **Scalability**: Handle varying data volumes
5. **Exactly-once Semantics**: Process each event exactly once

### Event Time vs Processing Time

```python
# Event time: When event actually occurred
event = {
    'user_id': 123,
    'event_type': 'click',
    'event_time': '2024-01-15T10:30:00Z',  # When user clicked
    'processing_time': '2024-01-15T10:30:05Z'  # When system processed
}

# Handling late-arriving data
class WatermarkStrategy:
    def __init__(self, max_out_of_orderness_ms=5000):
        self.max_delay = max_out_of_orderness_ms
    
    def get_watermark(self, current_max_timestamp):
        """
        Watermark = highest event time seen - max allowed delay
        Events older than watermark are considered late
        """
        return current_max_timestamp - self.max_delay
```

### Window Types

### 1. Tumbling Windows

```python
# Fixed, non-overlapping windows
# [0-5s] [5-10s] [10-15s]

from datetime import datetime, timedelta

class TumblingWindow:
    def __init__(self, window_size_seconds):
        self.window_size = timedelta(seconds=window_size_seconds)
        self.windows = {}
    
    def assign_window(self, event_time):
        """Assign event to a window"""
        window_start = event_time - timedelta(
            seconds=event_time.timestamp() % self.window_size.total_seconds()
        )
        window_end = window_start + self.window_size
        
        return (window_start, window_end)
    
    def process(self, event):
        event_time = datetime.fromisoformat(event['event_time'])
        window = self.assign_window(event_time)
        
        if window not in self.windows:
            self.windows[window] = []
        
        self.windows[window].append(event)
        
        return window

# Usage
window_processor = TumblingWindow(window_size_seconds=60)

events = [
    {'user_id': 1, 'value': 10, 'event_time': '2024-01-15T10:00:15Z'},
    {'user_id': 2, 'value': 20, 'event_time': '2024-01-15T10:00:45Z'},
    {'user_id': 3, 'value': 30, 'event_time': '2024-01-15T10:01:10Z'}
]

for event in events:
    window = window_processor.process(event)
    print(f"Event assigned to window: {window}")
```

### 2. Sliding Windows

```python
# Overlapping windows
# [0-5s] 
#   [2-7s]
#     [4-9s]

class SlidingWindow:
    def __init__(self, window_size_seconds, slide_interval_seconds):
        self.window_size = timedelta(seconds=window_size_seconds)
        self.slide = timedelta(seconds=slide_interval_seconds)
        self.windows = {}
    
    def get_windows(self, event_time):
        """Event can belong to multiple windows"""
        windows = []
        
        # Calculate all windows this event belongs to
        current_window_start = event_time - self.window_size
        
        while current_window_start <= event_time:
            window_end = current_window_start + self.window_size
            
            if current_window_start <= event_time < window_end:
                windows.append((current_window_start, window_end))
            
            current_window_start += self.slide
        
        return windows
```

### 3. Session Windows

```python
# Dynamic windows based on inactivity gaps
class SessionWindow:
    def __init__(self, gap_seconds):
        self.gap = timedelta(seconds=gap_seconds)
        self.sessions = {}
    
    def process(self, user_id, event_time):
        """Create session window with gap timeout"""
        
        if user_id not in self.sessions:
            # New session
            self.sessions[user_id] = {
                'start': event_time,
                'end': event_time,
                'events': []
            }
        else:
            session = self.sessions[user_id]
            
            # Check if within gap
            if event_time - session['end'] <= self.gap:
                # Extend existing session
                session['end'] = event_time
            else:
                # Start new session
                self.close_session(user_id)
                self.sessions[user_id] = {
                    'start': event_time,
                    'end': event_time,
                    'events': []
                }
        
        self.sessions[user_id]['events'].append(event_time)
        return self.sessions[user_id]
    
    def close_session(self, user_id):
        """Emit closed session"""
        if user_id in self.sessions:
            session = self.sessions.pop(user_id)
            # Emit session for processing
            return session
```

### Apache Kafka

### Producer

```python
from kafka import KafkaProducer
from kafka.errors import KafkaError
import json

class EventProducer:
    def __init__(self, bootstrap_servers):
        self.producer = KafkaProducer(
            bootstrap_servers=bootstrap_servers,
            value_serializer=lambda v: json.dumps(v).encode('utf-8'),
            key_serializer=lambda k: k.encode('utf-8') if k else None,
            acks='all',  # Wait for all replicas
            retries=3,
            max_in_flight_requests_per_connection=1  # Ensure ordering
        )
    
    def send_event(self, topic, key, value):
        """Send event to Kafka topic"""
        try:
            future = self.producer.send(
                topic=topic,
                key=key,
                value=value,
                partition=None  # Let Kafka decide based on key
            )
            
            # Block for metadata
            metadata = future.get(timeout=10)
            
            print(f"Message sent to {metadata.topic} "
                  f"partition {metadata.partition} "
                  f"offset {metadata.offset}")
            
            return metadata
        
        except KafkaError as e:
            print(f"Failed to send message: {e}")
            raise
    
    def close(self):
        self.producer.flush()
        self.producer.close()

# Usage
producer = EventProducer(['localhost:9092'])

event = {
    'user_id': 123,
    'event_type': 'purchase',
    'amount': 99.99,
    'timestamp': datetime.now().isoformat()
}

producer.send_event('user-events', key='123', value=event)
producer.close()
```

### Consumer

```python
from kafka import KafkaConsumer
import json

class EventConsumer:
    def __init__(self, bootstrap_servers, group_id, topics):
        self.consumer = KafkaConsumer(
            *topics,
            bootstrap_servers=bootstrap_servers,
            group_id=group_id,
            auto_offset_reset='earliest',
            enable_auto_commit=False,  # Manual commit for exactly-once
            value_deserializer=lambda m: json.loads(m.decode('utf-8'))
        )
    
    def process_events(self, processor_fn):
        """Process events with exactly-once semantics"""
        try:
            for message in self.consumer:
                try:
                    # Process message
                    result = processor_fn(message.value)
                    
                    # Commit offset only after successful processing
                    self.consumer.commit()
                    
                    print(f"Processed message from {message.topic} "
                          f"partition {message.partition} "
                          f"offset {message.offset}")
                
                except Exception as e:
                    print(f"Error processing message: {e}")
                    # Don't commit - will reprocess on restart
                    break
        
        finally:
            self.consumer.close()

# Usage
def process_event(event):
    print(f"Processing: {event}")
    # Business logic here
    return f"Processed {event['event_type']}"

consumer = EventConsumer(
    ['localhost:9092'],
    group_id='analytics-group',
    topics=['user-events']
)

consumer.process_events(process_event)
```

### Apache Flink

### Streaming Application

```python
from pyflink.datastream import StreamExecutionEnvironment
from pyflink.datastream.functions import MapFunction, KeyedProcessFunction
from pyflink.common.typeinfo import Types
from pyflink.common.watermark_strategy import WatermarkStrategy
from pyflink.common.time import Time

# Create execution environment
env = StreamExecutionEnvironment.get_execution_environment()
env.set_parallelism(4)

# Enable checkpointing for fault tolerance
env.enable_checkpointing(60000)  # Every 60 seconds

# Define data stream from Kafka
kafka_props = {
    'bootstrap.servers': 'localhost:9092',
    'group.id': 'flink-consumer'
}

stream = env.add_source(
    FlinkKafkaConsumer(
        topics='user-events',
        deserialization_schema=SimpleStringSchema(),
        properties=kafka_props
    )
)

# Parse JSON
class ParseEvent(MapFunction):
    def map(self, value):
        import json
        event = json.loads(value)
        return (
            event['user_id'],
            event['event_type'],
            event['amount'],
            event['timestamp']
        )

parsed = stream.map(ParseEvent(), output_type=Types.TUPLE([
    Types.STRING(),  # user_id
    Types.STRING(),  # event_type
    Types.FLOAT(),   # amount
    Types.STRING()   # timestamp
]))

# Assign timestamps and watermarks
watermark_strategy = WatermarkStrategy \
    .for_bounded_out_of_orderness(Time.seconds(5)) \
    .with_timestamp_assigner(lambda event, ts: parse_timestamp(event[3]))

watermarked = parsed.assign_timestamps_and_watermarks(watermark_strategy)

# Windowed aggregation
class AggregateFunction(KeyedProcessFunction):
    def process_element(self, value, ctx):
        user_id = value[0]
        amount = value[2]
        
        # Get or create state
        count_state = ctx.get_state(ValueStateDescriptor(
            "count", Types.INT()
        ))
        sum_state = ctx.get_state(ValueStateDescriptor(
            "sum", Types.FLOAT()
        ))
        
        count = count_state.value() or 0
        total = sum_state.value() or 0.0
        
        # Update state
        count_state.update(count + 1)
        sum_state.update(total + amount)
        
        # Emit result
        yield (user_id, count + 1, total + amount)

result = watermarked \
    .key_by(lambda x: x[0]) \
    .window(TumblingEventTimeWindows.of(Time.minutes(5))) \
    .process(AggregateFunction())

# Sink to Kafka
result.add_sink(
    FlinkKafkaProducer(
        topic='aggregated-events',
        serialization_schema=SimpleStringSchema(),
        producer_config=kafka_props
    )
)

# Execute
env.execute("User Event Aggregation")
```

### AWS Kinesis Data Analytics

### SQL-based Stream Processing

```sql
-- Create input stream
CREATE OR REPLACE STREAM "SOURCE_SQL_STREAM_001" (
    user_id INTEGER,
    event_type VARCHAR(50),
    amount DECIMAL(10,2),
    event_time TIMESTAMP
);

-- Tumbling window aggregation
CREATE OR REPLACE STREAM "DEST_SQL_STREAM_001" (
    user_id INTEGER,
    event_count BIGINT,
    total_amount DECIMAL(10,2),
    window_start TIMESTAMP,
    window_end TIMESTAMP
);

CREATE OR REPLACE PUMP "STREAM_PUMP_001" AS 
INSERT INTO "DEST_SQL_STREAM_001"
SELECT STREAM 
    user_id,
    COUNT(*) as event_count,
    SUM(amount) as total_amount,
    STEP("SOURCE_SQL_STREAM_001".ROWTIME BY INTERVAL '1' MINUTE) as window_start,
    STEP("SOURCE_SQL_STREAM_001".ROWTIME BY INTERVAL '1' MINUTE) + INTERVAL '1' MINUTE as window_end
FROM "SOURCE_SQL_STREAM_001"
GROUP BY 
    user_id,
    STEP("SOURCE_SQL_STREAM_001".ROWTIME BY INTERVAL '1' MINUTE);

-- Anomaly detection
CREATE OR REPLACE STREAM "ANOMALY_STREAM" (
    user_id INTEGER,
    amount DECIMAL(10,2),
    anomaly_score DOUBLE
);

CREATE OR REPLACE PUMP "ANOMALY_PUMP" AS
INSERT INTO "ANOMALY_STREAM"
SELECT STREAM 
    user_id,
    amount,
    ANOMALY_SCORE
FROM TABLE(
    RANDOM_CUT_FOREST(
        CURSOR(SELECT STREAM * FROM "SOURCE_SQL_STREAM_001")
    )
)
WHERE ANOMALY_SCORE > 2.0;
```

### Managed Apache Flink (Kinesis Data Analytics)

```python
import boto3

kda = boto3.client('kinesisanalyticsv2')

# Create Flink application
response = kda.create_application(
    ApplicationName='user-event-processor',
    RuntimeEnvironment='FLINK-1_15',
    ServiceExecutionRole='arn:aws:iam::ACCOUNT:role/KDARole',
    ApplicationConfiguration={
        'ApplicationCodeConfiguration': {
            'CodeContent': {
                'S3ContentLocation': {
                    'BucketARN': 'arn:aws:s3:::my-bucket',
                    'FileKey': 'flink-app.jar'
                }
            },
            'CodeContentType': 'ZIPFILE'
        },
        'EnvironmentProperties': {
            'PropertyGroups': [
                {
                    'PropertyGroupId': 'ConsumerConfigProperties',
                    'PropertyMap': {
                        'input.stream.name': 'user-events',
                        'aws.region': 'us-east-1'
                    }
                }
            ]
        },
        'FlinkApplicationConfiguration': {
            'CheckpointConfiguration': {
                'ConfigurationType': 'CUSTOM',
                'CheckpointingEnabled': True,
                'CheckpointInterval': 60000,
                'MinPauseBetweenCheckpoints': 5000
            },
            'ParallelismConfiguration': {
                'ConfigurationType': 'CUSTOM',
                'Parallelism': 4,
                'ParallelismPerKPU': 1,
                'AutoScalingEnabled': True
            }
        }
    }
)
```

### Change Data Capture (CDC)

```python
# Debezium connector for MySQL CDC
connector_config = {
    "name": "mysql-connector",
    "config": {
        "connector.class": "io.debezium.connector.mysql.MySqlConnector",
        "database.hostname": "mysql.example.com",
        "database.port": "3306",
        "database.user": "debezium",
        "database.password": "password",
        "database.server.id": "184054",
        "database.server.name": "mysql-server",
        "database.include.list": "inventory",
        "table.include.list": "inventory.customers,inventory.orders",
        "database.history.kafka.bootstrap.servers": "localhost:9092",
        "database.history.kafka.topic": "schema-changes"
    }
}

# Process CDC events
class CDCProcessor:
    def process_change(self, change_event):
        """Process database change event"""
        
        payload = change_event['payload']
        
        if payload['op'] == 'c':  # Create
            self.handle_insert(payload['after'])
        elif payload['op'] == 'u':  # Update
            self.handle_update(payload['before'], payload['after'])
        elif payload['op'] == 'd':  # Delete
            self.handle_delete(payload['before'])
    
    def handle_insert(self, record):
        print(f"New record: {record}")
        # Update cache, search index, etc.
    
    def handle_update(self, before, after):
        print(f"Updated: {before} -> {after}")
        # Invalidate cache, update denormalized data
    
    def handle_delete(self, record):
        print(f"Deleted: {record}")
        # Remove from cache, update aggregates
```

### Stream Processing Best Practices

### 1. Handle Late Data

```python
class LateDataHandler:
    def __init__(self, allowed_lateness_seconds):
        self.allowed_lateness = timedelta(seconds=allowed_lateness_seconds)
        self.closed_windows = {}
    
    def process(self, event, window):
        """Process event considering late arrival"""
        
        current_watermark = self.get_watermark()
        window_end = window[1]
        
        if current_watermark - window_end > self.allowed_lateness:
            # Too late - window already closed and emitted
            print(f"Discarding late event: {event}")
            self.emit_to_side_output(event)
        else:
            # Still within allowed lateness
            self.add_to_window(event, window)
            
            if window not in self.closed_windows:
                # Re-emit updated results
                self.emit_window_results(window)
```

### 2. Exactly-Once Processing

```python
class ExactlyOnceProcessor:
    def __init__(self):
        self.processed_ids = set()
        self.transaction_state = {}
    
    def process_with_deduplication(self, event):
        """Ensure exactly-once processing"""
        
        event_id = event['id']
        
        # Check if already processed
        if event_id in self.processed_ids:
            print(f"Skipping duplicate event: {event_id}")
            return
        
        # Start transaction
        transaction_id = self.begin_transaction()
        
        try:
            # Process event
            result = self.process_event(event)
            
            # Store result
            self.store_result(result, transaction_id)
            
            # Mark as processed
            self.processed_ids.add(event_id)
            
            # Commit transaction
            self.commit_transaction(transaction_id)
            
        except Exception as e:
            # Rollback on error
            self.rollback_transaction(transaction_id)
            raise
```

### 3. Backpressure Handling

```python
class BackpressureHandler:
    def __init__(self, buffer_size=1000, batch_size=100):
        self.buffer = []
        self.buffer_size = buffer_size
        self.batch_size = batch_size
    
    def add_event(self, event):
        """Add event with backpressure"""
        
        if len(self.buffer) >= self.buffer_size:
            # Buffer full - apply backpressure
            print("Buffer full, applying backpressure")
            self.process_batch(force=True)
        
        self.buffer.append(event)
        
        if len(self.buffer) >= self.batch_size:
            self.process_batch()
    
    def process_batch(self, force=False):
        """Process buffered events in batch"""
        
        if not self.buffer:
            return
        
        batch = self.buffer[:self.batch_size]
        
        try:
            # Process batch
            results = self.batch_process(batch)
            
            # Remove processed events
            self.buffer = self.buffer[self.batch_size:]
            
        except Exception as e:
            print(f"Batch processing failed: {e}")
            if force:
                # Discard to prevent indefinite blocking
                self.buffer = self.buffer[self.batch_size:]
```

### Key Takeaways

1. **Stream processing** enables real-time insights and immediate action
2. **Windowing** aggregates unbounded streams into bounded computations
3. **Watermarks** handle out-of-order and late data
4. **Exactly-once** semantics prevent duplicate processing
5. **Backpressure** prevents system overload
6. **Choose platform** based on: latency requirements, scale, ecosystem integration

### Next Steps

- Explore DevOps practices in cloud
- Learn about CI/CD pipelines
- Study infrastructure as code

---

## DevOps Fundamentals in Cloud

# DevOps Fundamentals in Cloud

### Overview

DevOps combines development and operations practices to deliver applications faster and more reliably. Cloud platforms provide comprehensive tools and services to implement DevOps workflows at scale.

### DevOps Core Principles

### 1. Culture and Collaboration

```yaml
# Teams working together
Development Team:
  - Write code
  - Unit tests
  - Feature development
  
Operations Team:
  - Infrastructure management
  - Monitoring and alerts
  - Incident response

DevOps Team (Combined):
  - Shared responsibility
  - Automated pipelines
  - Infrastructure as code
  - Continuous feedback
```

### 2. Automation

**Everything as Code**
```python
# Application Code
def process_order(order):
    validate(order)
    charge_payment(order.payment_info)
    create_shipment(order)
    return order_confirmation

# Infrastructure Code (Terraform)
resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
}

# Configuration Code (Ansible)
- name: Configure web server
  hosts: webservers
  tasks:
    - name: Install nginx
      apt:
        name: nginx
        state: present

# Pipeline Code (GitHub Actions)
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - run: npm tests
```

### 3. Measurement and Monitoring

**Key Metrics (DORA Metrics)**
```python
class DevOpsMetrics:
    def __init__(self):
        self.deployments = []
        self.incidents = []
    
    def deployment_frequency(self):
        """How often deploying to production"""
        # Elite: Multiple times per day
        # High: Once per day to once per week
        # Medium: Once per week to once per month
        # Low: Once per month to once per six months
        
        recent_deployments = [
            d for d in self.deployments 
            if d.timestamp > datetime.now() - timedelta(days=7)
        ]
        
        return len(recent_deployments) / 7  # Per day
    
    def lead_time_for_changes(self):
        """Time from commit to production"""
        # Elite: Less than one hour
        # High: One day to one week
        # Medium: One week to one month
        # Low: One month to six months
        
        lead_times = [
            (d.deployed_at - d.committed_at).total_seconds() / 3600
            for d in self.deployments
        ]
        
        return sum(lead_times) / len(lead_times)  # Avg hours
    
    def mean_time_to_restore(self):
        """Time to recover from failures"""
        # Elite: Less than one hour
        # High: Less than one day
        # Medium: One day to one week
        # Low: One week to one month
        
        restore_times = [
            (i.resolved_at - i.detected_at).total_seconds() / 3600
            for i in self.incidents
        ]
        
        return sum(restore_times) / len(restore_times)  # Avg hours
    
    def change_failure_rate(self):
        """Percentage of deployments causing failures"""
        # Elite: 0-15%
        # High: 16-30%
        # Medium: 31-45%
        # Low: 46-60%
        
        failed = [d for d in self.deployments if d.caused_incident]
        
        return len(failed) / len(self.deployments) * 100
```

### Version Control

### Git Workflows

**Trunk-Based Development**
```bash
# Main branch always deployable
git checkout main
git pull origin main

# Create short-lived feature branch
git checkout -b feature/user-authentication

# Make small, frequent commits
git add auth.py
git commit -m "Add user authentication endpoint"

# Push and create PR
git push origin feature/user-authentication

# After review, merge to main
git checkout main
git merge feature/user-authentication

# Deploy from main
git tag v1.0.1
git push origin v1.0.1
```

**GitFlow (for release-based)**
```bash
# Long-lived branches
main      # Production
develop   # Integration

# Create feature branch from develop
git checkout develop
git checkout -b feature/new-feature

# Work on feature
git commit -m "Implement new feature"

# Merge back to develop
git checkout develop
git merge feature/new-feature

# Create release branch
git checkout -b release/1.0.0 develop

# Fix any release issues
git commit -m "Fix release bug"

# Merge to main and develop
git checkout main
git merge release/1.0.0
git tag -a v1.0.0

git checkout develop
git merge release/1.0.0
```

### Continuous Integration

### GitHub Actions

```yaml
# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

env:
  NODE_VERSION: '18'
  REGISTRY: ghcr.io

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run unit tests
        run: npm test -- --coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/coverage-final.json
  
  security-scan:
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      
      - name: Run security scan
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          scan-ref: '.'
          format: 'sarif'
          output: 'trivy-results.sarif'
      
      - name: Upload scan results
        uses: github/codeql-action/upload-sarif@v2
        with:
          sarif_file: 'trivy-results.sarif'
  
  build:
    needs: [test, security-scan]
    runs-on: ubuntu-latest
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v3
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v2
      
      - name: Login to Container Registry
        uses: docker/login-action@v2
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      
      - name: Build and push Docker image
        uses: docker/build-push-action@v4
        with:
          context: .
          push: true
          tags: |
            ${{ env.REGISTRY }}/${{ github.repository }}:latest
            ${{ env.REGISTRY }}/${{ github.repository }}:${{ github.sha }}
          cache-from: type=registry,ref=${{ env.REGISTRY }}/${{ github.repository }}:buildcache
          cache-to: type=registry,ref=${{ env.REGISTRY }}/${{ github.repository }}:buildcache,mode=max
```

### AWS CodeBuild

```yaml
# buildspec.yml
version: 0.2

phases:
  pre_build:
    commands:
      - echo Logging in to Amazon ECR...
      - aws ecr get-login-password --region $AWS_DEFAULT_REGION | docker login --username AWS --password-stdin $AWS_ACCOUNT_ID.dkr.ecr.$AWS_DEFAULT_REGION.amazonaws.com
      - COMMIT_HASH=$(echo $CODEBUILD_RESOLVED_SOURCE_VERSION | cut -c 1-7)
      - IMAGE_TAG=${COMMIT_HASH:=latest}
  
  build:
    commands:
      - echo Build started on `date`
      - echo Building the Docker image...
      - docker build -t $IMAGE_REPO_NAME:$IMAGE_TAG .
      - docker tag $IMAGE_REPO_NAME:$IMAGE_TAG $AWS_ACCOUNT_ID.dkr.ecr.$AWS_DEFAULT_REGION.amazonaws.com/$IMAGE_REPO_NAME:$IMAGE_TAG
  
  post_build:
    commands:
      - echo Build completed on `date`
      - echo Pushing the Docker images...
      - docker push $AWS_ACCOUNT_ID.dkr.ecr.$AWS_DEFAULT_REGION.amazonaws.com/$IMAGE_REPO_NAME:$IMAGE_TAG
      - echo Writing image definitions file...
      - printf '[{"name":"%s","imageUri":"%s"}]' $CONTAINER_NAME $AWS_ACCOUNT_ID.dkr.ecr.$AWS_DEFAULT_REGION.amazonaws.com/$IMAGE_REPO_NAME:$IMAGE_TAG > imagedefinitions.json

artifacts:
  files:
    - imagedefinitions.json
    - appspec.yml
    - taskdef.json
```

### Azure Pipelines

```yaml
# azure-pipelines.yml
trigger:
  branches:
    include:
      - main
      - develop

pool:
  vmImage: 'ubuntu-latest'

variables:
  - group: production-variables
  - name: buildConfiguration
    value: 'Release'

stages:
  - stage: Build
    jobs:
      - job: BuildAndTest
        steps:
          - task: UseDotNet@2
            inputs:
              version: '7.x'
          
          - task: DotNetCoreCLI@2
            displayName: 'Restore packages'
            inputs:
              command: 'restore'
              projects: '**/*.csproj'
          
          - task: DotNetCoreCLI@2
            displayName: 'Build solution'
            inputs:
              command: 'build'
              arguments: '--configuration $(buildConfiguration) --no-restore'
          
          - task: DotNetCoreCLI@2
            displayName: 'Run tests'
            inputs:
              command: 'test'
              arguments: '--configuration $(buildConfiguration) --no-build --collect:"XPlat Code Coverage"'
          
          - task: PublishCodeCoverageResults@1
            inputs:
              codeCoverageTool: 'Cobertura'
              summaryFileLocation: '$(Agent.TempDirectory)/**/*coverage.cobertura.xml'
          
          - task: Docker@2
            displayName: 'Build and push image'
            inputs:
              containerRegistry: 'ACR Connection'
              repository: 'myapp'
              command: 'buildAndPush'
              Dockerfile: '**/Dockerfile'
              tags: |
                $(Build.BuildId)
                latest

  - stage: Deploy
    dependsOn: Build
    condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/main'))
    jobs:
      - deployment: DeployToProd
        environment: 'production'
        strategy:
          runOnce:
            deploy:
              steps:
                - task: AzureWebAppContainer@1
                  inputs:
                    azureSubscription: 'Azure Subscription'
                    appName: 'myapp-prod'
                    containers: 'myregistry.azurecr.io/myapp:$(Build.BuildId)'
```

### Testing in DevOps

### Test Pyramid

```python
# Unit Tests (70%)
import unittest

class TestOrderProcessing(unittest.TestCase):
    def test_validate_order(self):
        order = {'items': [], 'total': 0}
        self.assertFalse(validate_order(order))
    
    def test_calculate_total(self):
        order = {
            'items': [
                {'price': 10.00, 'quantity': 2},
                {'price': 5.00, 'quantity': 1}
            ]
        }
        self.assertEqual(calculate_total(order), 25.00)

# Integration Tests (20%)
import pytest

@pytest.fixture
def test_database():
    db = Database('test.db')
    db.create_tables()
    yield db
    db.cleanup()

def test_order_creation(test_database):
    order_service = OrderService(test_database)
    order = order_service.create_order({
        'customer_id': 123,
        'items': [{'product_id': 1, 'quantity': 2}]
    })
    assert order.id is not None
    assert order.status == 'pending'

# E2E Tests (10%)
from selenium import webdriver

class TestCheckoutFlow:
    def setup_method(self):
        self.driver = webdriver.Chrome()
    
    def test_complete_checkout(self):
        # Navigate to product page
        self.driver.get('https://example.com/products/123')
        
        # Add to cart
        add_button = self.driver.find_element_by_id('add-to-cart')
        add_button.click()
        
        # Proceed to checkout
        checkout_button = self.driver.find_element_by_id('checkout')
        checkout_button.click()
        
        # Fill form and submit
        # ... assertions ...
        
        assert 'Order Confirmed' in self.driver.page_source
    
    def teardown_method(self):
        self.driver.quit()
```

### Contract Testing

```python
# Provider (API) contract
from pact import Provider

provider = Provider('OrderAPI')

@provider.state('order 123 exists')
def order_exists():
    # Setup test data
    db.insert({'id': 123, 'status': 'pending'})

@provider.verify('/orders/123')
def verify_order_endpoint():
    # Test that provider matches contract
    response = test_client.get('/orders/123')
    return response.json()

# Consumer contract
from pact import Consumer

consumer = Consumer('WebApp').has_pact_with(Provider('OrderAPI'))

with consumer:
    consumer \
        .given('order 123 exists') \
        .upon_receiving('a request for order 123') \
        .with_request('GET', '/orders/123') \
        .will_respond_with(200, body={
            'id': 123,
            'status': 'pending'
        })
```

### Artifact Management

### Container Registry

```bash
# Build image
docker build -t myapp:1.0.0 .

# Tag for registry
docker tag myapp:1.0.0 myregistry.azurecr.io/myapp:1.0.0
docker tag myapp:1.0.0 myregistry.azurecr.io/myapp:latest

# Push to registry
az acr login --name myregistry
docker push myregistry.azurecr.io/myapp:1.0.0
docker push myregistry.azurecr.io/myapp:latest

# Scan for vulnerabilities
az acr task create \
  --registry myregistry \
  --name scan-on-push \
  --image myapp:{{.Run.ID}} \
  --context /dev/null \
  --commit-trigger-enabled false \
  --scan-on-push true
```

### Package Management

```yaml
# GitHub Packages
name: Publish Package

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    permissions:
      packages: write
      contents: read
    
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://npm.pkg.github.com'
      
      - run: npm ci
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

### Configuration Management

### Ansible

```yaml
# playbook.yml
---
- name: Configure web servers
  hosts: webservers
  become: yes
  
  vars:
    app_user: webapp
    app_port: 3000
  
  tasks:
    - name: Update apt cache
      apt:
        update_cache: yes
    
    - name: Install Node.js
      apt:
        name: nodejs
        state: present
    
    - name: Create app user
      user:
        name: "{{ app_user }}"
        system: yes
        shell: /bin/bash
    
    - name: Deploy application
      copy:
        src: /local/path/app/
        dest: /opt/webapp/
        owner: "{{ app_user }}"
        group: "{{ app_user }}"
      notify: Restart app
    
    - name: Configure systemd service
      template:
        src: webapp.service.j2
        dest: /etc/systemd/system/webapp.service
      notify: Restart app
    
    - name: Enable and start service
      systemd:
        name: webapp
        enabled: yes
        state: started
  
  handlers:
    - name: Restart app
      systemd:
        name: webapp
        state: restarted
```

### Secrets Management

### AWS Secrets Manager

```python
import boto3
import json

secrets = boto3.client('secretsmanager')

# Store secret
def create_secret(name, secret_value):
    response = secrets.create_secret(
        Name=name,
        SecretString=json.dumps(secret_value),
        Tags=[
            {'Key': 'Environment', 'Value': 'production'},
            {'Key': 'Application', 'Value': 'myapp'}
        ]
    )
    return response

# Retrieve secret
def get_secret(name):
    response = secrets.get_secret_value(SecretId=name)
    return json.loads(response['SecretString'])

# Rotate secret
def rotate_secret(name):
    response = secrets.rotate_secret(
        SecretId=name,
        RotationLambdaARN='arn:aws:lambda:region:account:function:rotation',
        RotationRules={'AutomaticallyAfterDays': 30}
    )
    return response

# Usage in application
db_credentials = get_secret('prod/database/credentials')
connection = connect_to_db(
    host=db_credentials['host'],
    user=db_credentials['username'],
    password=db_credentials['password']
)
```

### HashiCorp Vault

```python
import hvac

# Initialize client
client = hvac.Client(
    url='https://vault.example.com:8200',
    token='s.XXXXXXXXXXXXXXXX'
)

# Write secret
client.secrets.kv.v2.create_or_update_secret(
    path='myapp/database',
    secret={
        'username': 'dbuser',
        'password': 'secure-password'
    }
)

# Read secret
secret = client.secrets.kv.v2.read_secret_version(
    path='myapp/database'
)

db_creds = secret['data']['data']

# Dynamic secrets (database credentials)
creds = client.secrets.database.generate_credentials(
    name='myapp-role'
)

# Credentials automatically expire
username = creds['data']['username']
password = creds['data']['password']
```

### Key Takeaways

1. **DevOps culture** emphasizes collaboration and shared responsibility
2. **Automation** is fundamental: code, infrastructure, pipelines, testing
3. **DORA metrics** measure DevOps performance
4. **CI/CD pipelines** automate build, test, and deployment
5. **Test pyramid**: Many unit tests, some integration tests, few E2E tests
6. **Secrets management** keeps credentials secure and rotated

### Next Steps

- Deep dive into CI/CD pipeline patterns
- Learn Infrastructure as Code with Terraform
- Explore container orchestration with Kubernetes

---

## CI/CD Pipelines

# CI/CD Pipelines

### Overview

Continuous Integration and Continuous Deployment (CI/CD) pipelines automate the journey from code commit to production deployment. This lesson covers advanced pipeline patterns, deployment strategies, and best practices.

### CI/CD Architecture

```
Developer → Version Control → CI Pipeline → CD Pipeline → Production
    │             │               │             │            │
 Commit      Webhook         Build/Test    Deploy/Monitor  Users
                                 │
                              Artifacts
                           (Docker, Packages)
```

### Advanced Pipeline Patterns

### Multi-Stage Pipeline

```yaml
# GitLab CI Pipeline
stages:
  - build
  - test
  - security
  - package
  - deploy

variables:
  DOCKER_DRIVER: overlay2
  DOCKER_TLS_CERTDIR: "/certs"

# Build Stage
build:
  stage: build
  image: node:18-alpine
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/
    expire_in: 1 hour
  cache:
    key: ${CI_COMMIT_REF_SLUG}
    paths:
      - node_modules/
  only:
    - branches

# Unit Tests
test:unit:
  stage: test
  image: node:18-alpine
  script:
    - npm ci
    - npm run test:unit -- --coverage
  coverage: '/Statements\s*:\s*(\d+\.\d+)%/'
  artifacts:
    reports:
      junit: junit.xml
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml

# Integration Tests
test:integration:
  stage: test
  services:
    - postgres:14
    - redis:7
  variables:
    POSTGRES_DB: testdb
    POSTGRES_USER: testuser
    POSTGRES_PASSWORD: testpass
  script:
    - npm ci
    - npm run test:integration
  only:
    - merge_requests
    - main

# Security Scanning
security:sast:
  stage: security
  image: returntocorp/semgrep
  script:
    - semgrep --config=auto --json -o sast-report.json
  artifacts:
    reports:
      sast: sast-report.json

security:dependency:
  stage: security
  image: aquasec/trivy
  script:
    - trivy fs --format json -o dependency-report.json .
  artifacts:
    reports:
      dependency_scanning: dependency-report.json

# Docker Build
package:docker:
  stage: package
  image: docker:latest
  services:
    - docker:dind
  before_script:
    - docker login -u $CI_REGISTRY_USER -p $CI_REGISTRY_PASSWORD $CI_REGISTRY
  script:
    - docker build
        --cache-from $CI_REGISTRY_IMAGE:latest
        --tag $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
        --tag $CI_REGISTRY_IMAGE:latest
        .
    - docker push $CI_REGISTRY_IMAGE:$CI_COMMIT_SHA
    - docker push $CI_REGISTRY_IMAGE:latest
  only:
    - main
    - tags

# Deploy to Staging
deploy:staging:
  stage: deploy
  image: alpine/helm:latest
  script:
    - helm upgrade --install myapp ./charts/myapp
        --namespace staging
        --set image.tag=$CI_COMMIT_SHA
        --values ./charts/myapp/values-staging.yaml
  environment:
    name: staging
    url: https://staging.example.com
    on_stop: stop:staging
  only:
    - main

# Deploy to Production
deploy:production:
  stage: deploy
  image: alpine/helm:latest
  script:
    - helm upgrade --install myapp ./charts/myapp
        --namespace production
        --set image.tag=$CI_COMMIT_SHA
        --values ./charts/myapp/values-production.yaml
  environment:
    name: production
    url: https://example.com
  when: manual
  only:
    - tags
```

### Parallel Pipeline Execution

```yaml
# Jenkins Pipeline (Jenkinsfile)
pipeline {
    agent any
    
    environment {
        DOCKER_REGISTRY = 'registry.example.com'
        APP_NAME = 'myapp'
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        
        stage('Parallel Tests') {
            parallel {
                stage('Unit Tests') {
                    agent {
                        docker {
                            image 'node:18-alpine'
                        }
                    }
                    steps {
                        sh 'npm ci'
                        sh 'npm run test:unit'
                    }
                    post {
                        always {
                            junit 'test-results/junit.xml'
                        }
                    }
                }
                
                stage('Lint') {
                    agent {
                        docker {
                            image 'node:18-alpine'
                        }
                    }
                    steps {
                        sh 'npm ci'
                        sh 'npm run lint'
                    }
                }
                
                stage('Security Scan') {
                    steps {
                        sh 'docker run --rm -v $(pwd):/src aquasec/trivy fs /src'
                    }
                }
            }
        }
        
        stage('Build') {
            steps {
                script {
                    docker.build("${DOCKER_REGISTRY}/${APP_NAME}:${BUILD_NUMBER}")
                }
            }
        }
        
        stage('Push') {
            steps {
                script {
                    docker.withRegistry("https://${DOCKER_REGISTRY}", 'registry-credentials') {
                        docker.image("${DOCKER_REGISTRY}/${APP_NAME}:${BUILD_NUMBER}").push()
                        docker.image("${DOCKER_REGISTRY}/${APP_NAME}:${BUILD_NUMBER}").push('latest')
                    }
                }
            }
        }
        
        stage('Deploy to Staging') {
            steps {
                kubernetesDeploy(
                    configs: 'k8s/staging/*.yaml',
                    kubeconfigId: 'staging-kubeconfig',
                    enableConfigSubstitution: true
                )
            }
        }
        
        stage('Smoke Tests') {
            steps {
                sh '''
                    curl -f https://staging.example.com/health || exit 1
                    npm run test:smoke -- --url=https://staging.example.com
                '''
            }
        }
        
        stage('Deploy to Production') {
            when {
                branch 'main'
            }
            input {
                message "Deploy to production?"
                ok "Deploy"
            }
            steps {
                kubernetesDeploy(
                    configs: 'k8s/production/*.yaml',
                    kubeconfigId: 'production-kubeconfig',
                    enableConfigSubstitution: true
                )
            }
        }
    }
    
    post {
        success {
            slackSend(
                color: 'good',
                message: "Pipeline succeeded: ${env.JOB_NAME} #${env.BUILD_NUMBER}"
            )
        }
        failure {
            slackSend(
                color: 'danger',
                message: "Pipeline failed: ${env.JOB_NAME} #${env.BUILD_NUMBER}"
            )
        }
    }
}
```

### Deployment Strategies

### Blue-Green Deployment

```yaml
# Kubernetes Blue-Green Deployment
---
# Blue deployment (current)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp-blue
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
      version: blue
  template:
    metadata:
      labels:
        app: myapp
        version: blue
    spec:
      containers:
      - name: myapp
        image: myapp:1.0.0
---
# Green deployment (new)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp-green
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
      version: green
  template:
    metadata:
      labels:
        app: myapp
        version: green
    spec:
      containers:
      - name: myapp
        image: myapp:2.0.0
---
# Service initially pointing to blue
apiVersion: v1
kind: Service
metadata:
  name: myapp
spec:
  selector:
    app: myapp
    version: blue  # Switch to 'green' after validation
  ports:
  - port: 80
    targetPort: 8080
```

**Automated Blue-Green Swap**
```python
from kubernetes import client, config

def blue_green_deploy(namespace, new_version):
    config.load_kube_config()
    apps_v1 = client.AppsV1Api()
    core_v1 = client.CoreV1Api()
    
    # Get current active version from service
    service = core_v1.read_namespaced_service('myapp', namespace)
    current_version = service.spec.selector.get('version', 'blue')
    new_color = 'green' if current_version == 'blue' else 'blue'
    
    print(f"Current: {current_version}, Deploying to: {new_color}")
    
    # Update inactive deployment with new version
    deployment = apps_v1.read_namespaced_deployment(f'myapp-{new_color}', namespace)
    deployment.spec.template.spec.containers[0].image = f'myapp:{new_version}'
    apps_v1.patch_namespaced_deployment(f'myapp-{new_color}', namespace, deployment)
    
    # Wait for deployment to be ready
    wait_for_deployment(apps_v1, namespace, f'myapp-{new_color}')
    
    # Run health checks
    if not health_check(f'myapp-{new_color}', namespace):
        print("Health check failed, rolling back")
        return False
    
    # Switch service to new deployment
    service.spec.selector['version'] = new_color
    core_v1.patch_namespaced_service('myapp', namespace, service)
    
    print(f"Successfully switched to {new_color}")
    return True
```

### Canary Deployment

```yaml
# Istio Virtual Service for Canary
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: myapp
spec:
  hosts:
  - myapp.example.com
  http:
  - match:
    - headers:
        x-canary:
          exact: "true"
    route:
    - destination:
        host: myapp
        subset: canary
  - route:
    - destination:
        host: myapp
        subset: stable
      weight: 90
    - destination:
        host: myapp
        subset: canary
      weight: 10  # 10% of traffic to canary
---
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: myapp
spec:
  host: myapp
  subsets:
  - name: stable
    labels:
      version: v1
  - name: canary
    labels:
      version: v2
```

**Progressive Canary with Flagger**
```yaml
apiVersion: flagger.app/v1beta1
kind: Canary
metadata:
  name: myapp
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  service:
    port: 80
  analysis:
    interval: 1m
    threshold: 5
    maxWeight: 50
    stepWeight: 10
    metrics:
    - name: request-success-rate
      thresholdRange:
        min: 99
      interval: 1m
    - name: request-duration
      thresholdRange:
        max: 500
      interval: 1m
    webhooks:
    - name: load-test
      url: http://flagger-loadtester/
      timeout: 5s
      metadata:
        cmd: "hey -z 1m -q 10 -c 2 http://myapp-canary/"
```

### Rolling Update

```yaml
# Kubernetes Rolling Update
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 10
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 2        # Create 2 extra pods during update
      maxUnavailable: 1  # Max 1 pod unavailable during update
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
      - name: myapp
        image: myapp:2.0.0
        readinessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 5
          periodSeconds: 5
        livenessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 15
          periodSeconds: 10
```

### AWS CodePipeline

```python
import boto3

codepipeline = boto3.client('codepipeline')

# Create pipeline
def create_pipeline():
    response = codepipeline.create_pipeline(
        pipeline={
            'name': 'myapp-pipeline',
            'roleArn': 'arn:aws:iam::ACCOUNT:role/CodePipelineRole',
            'artifactStore': {
                'type': 'S3',
                'location': 'my-pipeline-artifacts'
            },
            'stages': [
                {
                    'name': 'Source',
                    'actions': [
                        {
                            'name': 'SourceAction',
                            'actionTypeId': {
                                'category': 'Source',
                                'owner': 'AWS',
                                'provider': 'CodeCommit',
                                'version': '1'
                            },
                            'configuration': {
                                'RepositoryName': 'myapp',
                                'BranchName': 'main'
                            },
                            'outputArtifacts': [{'name': 'SourceOutput'}]
                        }
                    ]
                },
                {
                    'name': 'Build',
                    'actions': [
                        {
                            'name': 'BuildAction',
                            'actionTypeId': {
                                'category': 'Build',
                                'owner': 'AWS',
                                'provider': 'CodeBuild',
                                'version': '1'
                            },
                            'configuration': {
                                'ProjectName': 'myapp-build'
                            },
                            'inputArtifacts': [{'name': 'SourceOutput'}],
                            'outputArtifacts': [{'name': 'BuildOutput'}]
                        }
                    ]
                },
                {
                    'name': 'Deploy',
                    'actions': [
                        {
                            'name': 'DeployAction',
                            'actionTypeId': {
                                'category': 'Deploy',
                                'owner': 'AWS',
                                'provider': 'ECS',
                                'version': '1'
                            },
                            'configuration': {
                                'ClusterName': 'myapp-cluster',
                                'ServiceName': 'myapp-service',
                                'FileName': 'imagedefinitions.json'
                            },
                            'inputArtifacts': [{'name': 'BuildOutput'}]
                        }
                    ]
                }
            ]
        }
    )
    
    return response
```

### Pipeline Testing

### Smoke Tests

```python
import requests
import time

def run_smoke_tests(base_url, max_retries=5):
    """Basic health checks after deployment"""
    
    tests = [
        {'name': 'Health Check', 'path': '/health', 'expected_status': 200},
        {'name': 'API Endpoint', 'path': '/api/v1/status', 'expected_status': 200},
        {'name': 'Database Connection', 'path': '/api/v1/db-health', 'expected_status': 200}
    ]
    
    for test in tests:
        url = f"{base_url}{test['path']}"
        
        for attempt in range(max_retries):
            try:
                response = requests.get(url, timeout=5)
                
                if response.status_code == test['expected_status']:
                    print(f"✅ {test['name']}: PASSED")
                    break
                else:
                    print(f"❌ {test['name']}: FAILED (Status: {response.status_code})")
                    if attempt == max_retries - 1:
                        return False
            
            except requests.exceptions.RequestException as e:
                print(f"⚠️ {test['name']}: RETRY {attempt + 1}/{max_retries} ({e})")
                if attempt < max_retries - 1:
                    time.sleep(2 ** attempt)  # Exponential backoff
                else:
                    return False
    
    return True

# Run after deployment
if not run_smoke_tests('https://staging.example.com'):
    print("Smoke tests failed, rolling back deployment")
    exit(1)
```

### Load Testing in Pipeline

```javascript
// k6 load test script
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },  // Ramp up
    { duration: '1m', target: 20 },   // Stay at 20 users
    { duration: '30s', target: 0 },   // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
    http_req_failed: ['rate<0.01'],   // Error rate < 1%
  },
};

export default function () {
  const response = http.get('https://staging.example.com/api/products');
  
  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  
  sleep(1);
}
```

### Pipeline Monitoring

```python
from datadog import initialize, api
import time

# Initialize Datadog
options = {
    'api_key': 'YOUR_API_KEY',
    'app_key': 'YOUR_APP_KEY'
}
initialize(**options)

def track_deployment(service, version, environment):
    """Track deployment in monitoring system"""
    
    api.Event.create(
        title=f'Deployment: {service} v{version}',
        text=f'Deployed {service} version {version} to {environment}',
        tags=[f'service:{service}', f'environment:{environment}', f'version:{version}'],
        alert_type='info'
    )

def monitor_deployment_health(service, environment, duration_minutes=5):
    """Monitor metrics after deployment"""
    
    end_time = int(time.time())
    start_time = end_time - (duration_minutes * 60)
    
    # Query error rate
    error_rate = api.Metric.query(
        start=start_time,
        end=end_time,
        query=f'avg:trace.web.request.errors{{service:{service},env:{environment}}}'
    )
    
    # Query latency
    latency = api.Metric.query(
        start=start_time,
        end=end_time,
        query=f'avg:trace.web.request.duration{{service:{service},env:{environment}}}.as_rate()'
    )
    
    # Check thresholds
    if error_rate['series'] and error_rate['series'][0]['pointlist'][-1][1] > 0.01:
        print("❌ High error rate detected!")
        return False
    
    if latency['series'] and latency['series'][0]['pointlist'][-1][1] > 500:
        print("❌ High latency detected!")
        return False
    
    print("✅ Deployment health check passed")
    return True

# Usage in pipeline
track_deployment('myapp', '2.0.0', 'production')
time.sleep(300)  # Wait 5 minutes
if not monitor_deployment_health('myapp', 'production'):
    # Rollback deployment
    print("Rolling back deployment")
```

### Key Takeaways

1. **CI/CD pipelines** automate build, test, and deployment
2. **Multi-stage pipelines** provide comprehensive validation
3. **Deployment strategies**: Blue-green, canary, rolling updates
4. **Testing in pipeline**: Unit, integration, smoke, load tests
5. **Monitoring** deployments ensures successful releases
6. **Rollback capability** is essential for production deployments

### Next Steps

- Learn Infrastructure as Code with Terraform
- Explore GitOps deployment patterns
- Study chaos engineering and resilience testing

---

## Infrastructure as Code - Terraform

# Infrastructure as Code - Terraform

### Overview

Terraform is a declarative infrastructure as code tool that enables you to define and provision cloud infrastructure using a high-level configuration language. This lesson covers Terraform fundamentals and advanced patterns across multiple cloud providers.

### Terraform Basics

### Installation and Setup

```bash
# Install Terraform (macOS)
brew install terraform

# Verify installation
terraform version

# Initialize working directory
terraform init

# Format configuration files
terraform fmt

# Validate configuration
terraform validate

# Plan changes
terraform plan

# Apply changes
terraform apply

# Destroy infrastructure
terraform destroy
```

### Basic Configuration

```hcl
# provider.tf
terraform {
  required_version = ">= 1.0"
  
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  
  backend "s3" {
    bucket         = "my-terraform-state"
    key            = "prod/terraform.tfstate"
    region         = "us-east-1"
    encrypt        = true
    dynamodb_table = "terraform-locks"
  }
}

provider "aws" {
  region = var.aws_region
  
  default_tags {
    tags = {
      Environment = var.environment
      ManagedBy   = "Terraform"
      Project     = var.project_name
    }
  }
}
```

### AWS Infrastructure

### VPC and Networking

```hcl
# vpc.tf
resource "aws_vpc" "main" {
  cidr_block           = var.vpc_cidr
  enable_dns_hostnames = true
  enable_dns_support   = true
  
  tags = {
    Name = "${var.project_name}-vpc"
  }
}

resource "aws_subnet" "public" {
  count             = length(var.public_subnet_cidrs)
  vpc_id            = aws_vpc.main.id
  cidr_block        = var.public_subnet_cidrs[count.index]
  availability_zone = data.aws_availability_zones.available.names[count.index]
  
  map_public_ip_on_launch = true
  
  tags = {
    Name = "${var.project_name}-public-${count.index + 1}"
    Type = "Public"
  }
}

resource "aws_subnet" "private" {
  count             = length(var.private_subnet_cidrs)
  vpc_id            = aws_vpc.main.id
  cidr_block        = var.private_subnet_cidrs[count.index]
  availability_zone = data.aws_availability_zones.available.names[count.index]
  
  tags = {
    Name = "${var.project_name}-private-${count.index + 1}"
    Type = "Private"
  }
}

resource "aws_internet_gateway" "main" {
  vpc_id = aws_vpc.main.id
  
  tags = {
    Name = "${var.project_name}-igw"
  }
}

resource "aws_eip" "nat" {
  count  = var.enable_nat_gateway ? length(var.public_subnet_cidrs) : 0
  domain = "vpc"
  
  tags = {
    Name = "${var.project_name}-nat-eip-${count.index + 1}"
  }
}

resource "aws_nat_gateway" "main" {
  count         = var.enable_nat_gateway ? length(var.public_subnet_cidrs) : 0
  allocation_id = aws_eip.nat[count.index].id
  subnet_id     = aws_subnet.public[count.index].id
  
  tags = {
    Name = "${var.project_name}-nat-${count.index + 1}"
  }
  
  depends_on = [aws_internet_gateway.main]
}

resource "aws_route_table" "public" {
  vpc_id = aws_vpc.main.id
  
  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.main.id
  }
  
  tags = {
    Name = "${var.project_name}-public-rt"
  }
}

resource "aws_route_table" "private" {
  count  = length(var.private_subnet_cidrs)
  vpc_id = aws_vpc.main.id
  
  route {
    cidr_block     = "0.0.0.0/0"
    nat_gateway_id = var.enable_nat_gateway ? aws_nat_gateway.main[count.index].id : null
  }
  
  tags = {
    Name = "${var.project_name}-private-rt-${count.index + 1}"
  }
}

resource "aws_route_table_association" "public" {
  count          = length(var.public_subnet_cidrs)
  subnet_id      = aws_subnet.public[count.index].id
  route_table_id = aws_route_table.public.id
}

resource "aws_route_table_association" "private" {
  count          = length(var.private_subnet_cidrs)
  subnet_id      = aws_subnet.private[count.index].id
  route_table_id = aws_route_table.private[count.index].id
}
```

### ECS Cluster with Fargate

```hcl
# ecs.tf
resource "aws_ecs_cluster" "main" {
  name = "${var.project_name}-cluster"
  
  setting {
    name  = "containerInsights"
    value = "enabled"
  }
  
  tags = {
    Name = "${var.project_name}-ecs-cluster"
  }
}

resource "aws_ecs_task_definition" "app" {
  family                   = "${var.project_name}-app"
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]
  cpu                      = var.task_cpu
  memory                   = var.task_memory
  execution_role_arn       = aws_iam_role.ecs_execution.arn
  task_role_arn            = aws_iam_role.ecs_task.arn
  
  container_definitions = jsonencode([
    {
      name      = "app"
      image     = "${var.ecr_repository_url}:${var.app_version}"
      essential = true
      
      portMappings = [
        {
          containerPort = var.container_port
          protocol      = "tcp"
        }
      ]
      
      environment = [
        {
          name  = "ENVIRONMENT"
          value = var.environment
        },
        {
          name  = "LOG_LEVEL"
          value = var.log_level
        }
      ]
      
      secrets = [
        {
          name      = "DB_PASSWORD"
          valueFrom = aws_secretsmanager_secret.db_password.arn
        }
      ]
      
      logConfiguration = {
        logDriver = "awslogs"
        options = {
          "awslogs-group"         = aws_cloudwatch_log_group.app.name
          "awslogs-region"        = var.aws_region
          "awslogs-stream-prefix" = "ecs"
        }
      }
      
      healthCheck = {
        command     = ["CMD-SHELL", "curl -f http://localhost:${var.container_port}/health || exit 1"]
        interval    = 30
        timeout     = 5
        retries     = 3
        startPeriod = 60
      }
    }
  ])
}

resource "aws_ecs_service" "app" {
  name            = "${var.project_name}-service"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.app.arn
  desired_count   = var.service_desired_count
  launch_type     = "FARGATE"
  
  network_configuration {
    subnets          = aws_subnet.private[*].id
    security_groups  = [aws_security_group.ecs_tasks.id]
    assign_public_ip = false
  }
  
  load_balancer {
    target_group_arn = aws_lb_target_group.app.arn
    container_name   = "app"
    container_port   = var.container_port
  }
  
  deployment_configuration {
    maximum_percent         = 200
    minimum_healthy_percent = 100
  }
  
  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }
  
  depends_on = [aws_lb_listener.https]
}

resource "aws_appautoscaling_target" "ecs" {
  max_capacity       = var.autoscaling_max_capacity
  min_capacity       = var.autoscaling_min_capacity
  resource_id        = "service/${aws_ecs_cluster.main.name}/${aws_ecs_service.app.name}"
  scalable_dimension = "ecs:service:DesiredCount"
  service_namespace  = "ecs"
}

resource "aws_appautoscaling_policy" "cpu" {
  name               = "${var.project_name}-cpu-autoscaling"
  policy_type        = "TargetTrackingScaling"
  resource_id        = aws_appautoscaling_target.ecs.resource_id
  scalable_dimension = aws_appautoscaling_target.ecs.scalable_dimension
  service_namespace  = aws_appautoscaling_target.ecs.service_namespace
  
  target_tracking_scaling_policy_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ECSServiceAverageCPUUtilization"
    }
    target_value = 70.0
  }
}
```

### RDS Database

```hcl
# rds.tf
resource "aws_db_subnet_group" "main" {
  name       = "${var.project_name}-db-subnet-group"
  subnet_ids = aws_subnet.private[*].id
  
  tags = {
    Name = "${var.project_name}-db-subnet-group"
  }
}

resource "aws_db_instance" "main" {
  identifier     = "${var.project_name}-db"
  engine         = "postgres"
  engine_version = "14.7"
  instance_class = var.db_instance_class
  
  allocated_storage     = var.db_allocated_storage
  max_allocated_storage = var.db_max_allocated_storage
  storage_encrypted     = true
  storage_type          = "gp3"
  
  db_name  = var.db_name
  username = var.db_username
  password = random_password.db_password.result
  
  db_subnet_group_name   = aws_db_subnet_group.main.name
  vpc_security_group_ids = [aws_security_group.rds.id]
  
  backup_retention_period = var.db_backup_retention_period
  backup_window           = "03:00-04:00"
  maintenance_window      = "sun:04:00-sun:05:00"
  
  multi_az               = var.environment == "production"
  deletion_protection    = var.environment == "production"
  skip_final_snapshot    = var.environment != "production"
  final_snapshot_identifier = var.environment == "production" ? "${var.project_name}-final-snapshot" : null
  
  performance_insights_enabled = true
  enabled_cloudwatch_logs_exports = ["postgresql", "upgrade"]
  
  tags = {
    Name = "${var.project_name}-db"
  }
}

resource "random_password" "db_password" {
  length  = 32
  special = true
}

resource "aws_secretsmanager_secret" "db_password" {
  name = "${var.project_name}/db/password"
  
  tags = {
    Name = "${var.project_name}-db-password"
  }
}

resource "aws_secretsmanager_secret_version" "db_password" {
  secret_id     = aws_secretsmanager_secret.db_password.id
  secret_string = random_password.db_password.result
}
```

### Azure Infrastructure

### Resource Group and Networking

```hcl
# azure.tf
terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.0"
    }
  }
}

provider "azurerm" {
  features{}
}

resource "azurerm_resource_group" "main" {
  name     = "${var.project_name}-rg"
  location = var.location
  
  tags = {
    Environment = var.environment
    ManagedBy   = "Terraform"
  }
}

resource "azurerm_virtual_network" "main" {
  name                = "${var.project_name}-vnet"
  address_space       = [var.vnet_address_space]
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  
  tags = {
    Name = "${var.project_name}-vnet"
  }
}

resource "azurerm_subnet" "app" {
  name                 = "app-subnet"
  resource_group_name  = azurerm_resource_group.main.name
  virtual_network_name = azurerm_virtual_network.main.name
  address_prefixes     = [var.app_subnet_cidr]
  
  delegation {
    name = "delegation"
    service_delegation {
      name    = "Microsoft.ContainerInstance/containerGroups"
      actions = ["Microsoft.Network/virtualNetworks/subnets/action"]
    }
  }
}

resource "azurerm_subnet" "data" {
  name                 = "data-subnet"
  resource_group_name  = azurerm_resource_group.main.name
  virtual_network_name = azurerm_virtual_network.main.name
  address_prefixes     = [var.data_subnet_cidr]
  
  service_endpoints = ["Microsoft.Sql", "Microsoft.Storage"]
}
```

### App Service

```hcl
#app-service.tf
resource "azurerm_service_plan" "main" {
  name                = "${var.project_name}-plan"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  os_type             = "Linux"
  sku_name            = var.app_service_plan_sku
  
  tags = {
    Name = "${var.project_name}-plan"
  }
}

resource "azurerm_linux_web_app" "main" {
  name                = "${var.project_name}-app"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  service_plan_id     = azurerm_service_plan.main.id
  
  site_config {
    always_on = true
    
    application_stack {
      node_version = "18-lts"
    }
    
    health_check_path = "/health"
  }
  
  app_settings = {
    "ENVIRONMENT"            = var.environment
    "DATABASE_URL"           = "@Microsoft.KeyVault(SecretUri=${azurerm_key_vault_secret.db_connection.id})"
    "APPINSIGHTS_INSTRUMENTATIONKEY" = azurerm_application_insights.main.instrumentation_key
  }
  
  identity {
    type = "SystemAssigned"
  }
  
  logs {
    application_logs {
      file_system_level = "Information"
    }
    
    http_logs {
      file_system {
        retention_in_days = 7
        retention_in_mb   = 50
      }
    }
  }
  
  tags = {
    Name = "${var.project_name}-app"
  }
}

resource "azurerm_app_service_virtual_network_swift_connection" "main" {
  app_service_id = azurerm_linux_web_app.main.id
  subnet_id      = azurerm_subnet.app.id
}
```

### Google Cloud Infrastructure

### GKE Cluster

```hcl
# gke.tf
resource "google_container_cluster" "main" {
  name     = "${var.project_name}-cluster"
  location = var.region
  
  # Regional cluster for HA
  node_locations = var.node_zones
  
  # We can't create a cluster with no node pool defined, but we want to only use
  # separately managed node pools. So we create the smallest possible default
  # node pool and immediately delete it.
  remove_default_node_pool = true
  initial_node_count       = 1
  
  network    = google_compute_network.vpc.name
  subnetwork = google_compute_subnetwork.subnet.name
  
  networking_mode = "VPC_NATIVE"
  
  ip_allocation_policy {
    cluster_secondary_range_name  = "pods"
    services_secondary_range_name = "services"
  }
  
  # Security
  master_auth {
    client_certificate_config {
      issue_client_certificate = false
    }
  }
  
  private_cluster_config {
    enable_private_nodes    = true
    enable_private_endpoint = false
    master_ipv4_cidr_block  = "172.16.0.0/28"
  }
  
  # Logging and monitoring
  logging_service    = "logging.googleapis.com/kubernetes"
  monitoring_service = "monitoring.googleapis.com/kubernetes"
  
  # Workload Identity
  workload_identity_config {
    workload_pool = "${var.project_id}.svc.id.goog"
  }
  
  # Maintenance window
  maintenance_policy {
    daily_maintenance_window {
      start_time = "03:00"
    }
  }
  
  # Addons
  addons_config {
    http_load_balancing {
      disabled = false
    }
    
    horizontal_pod_autoscaling {
      disabled = false
    }
    
    network_policy_config {
      disabled = false
    }
  }
  
  network_policy {
    enabled = true
  }
}

resource "google_container_node_pool" "primary" {
  name       = "${var.project_name}-node-pool"
  location   = var.region
  cluster    = google_container_cluster.main.name
  node_count = var.node_count
  
  autoscaling {
    min_node_count = var.min_node_count
    max_node_count = var.max_node_count
  }
  
  management {
    auto_repair  = true
    auto_upgrade = true
  }
  
  node_config {
    machine_type = var.machine_type
    disk_size_gb = 100
    disk_type    = "pd-standard"
    
    oauth_scopes = [
      "https://www.googleapis.com/auth/cloud-platform"
    ]
    
    metadata = {
      disable-legacy-endpoints = "true"
    }
    
    labels = {
      environment = var.environment
    }
    
    tags = ["gke-node", "${var.project_name}-node"]
    
    workload_metadata_config {
      mode = "GKE_METADATA"
    }
  }
}
```

### Terraform Modules

### Module Structure

```hcl
# modules/vpc/main.tf
variable "project_name" {
  type = string
}

variable "vpc_cidr" {
  type = string
}

variable "public_subnet_cidrs" {
  type = list(string)
}

variable "private_subnet_cidrs" {
  type = list(string)
}

resource "aws_vpc" "this" {
  cidr_block           = var.vpc_cidr
  enable_dns_hostnames = true
  enable_dns_support   = true
  
  tags = {
    Name = "${var.project_name}-vpc"
  }
}

# ...rest of VPC resources...

output "vpc_id" {
  value = aws_vpc.this.id
}

output "public_subnet_ids" {
  value = aws_subnet.public[*].id
}

output "private_subnet_ids" {
  value = aws_subnet.private[*].id
}

# Using the module
module "vpc" {
  source = "./modules/vpc"
  
  project_name          = var.project_name
  vpc_cidr              = "10.0.0.0/16"
  public_subnet_cidrs   = ["10.0.1.0/24", "10.0.2.0/24"]
  private_subnet_cidrs  = ["10.0.11.0/24", "10.0.12.0/24"]
}
```

### Advanced Patterns

### Workspaces

```bash
# Create workspace
terraform workspace new staging
terraform workspace new production

# List workspaces
terraform workspace list

# Switch workspace
terraform workspace select production

# Show current workspace
terraform workspace show
```

```hcl
# Use workspace in configuration
locals {
  environment = terraform.workspace
  
  instance_count = {
    development = 1
    staging     = 2
    production  = 5
  }
}

resource "aws_instance" "app" {
  count         = local.instance_count[local.environment]
  instance_type = local.environment == "production" ? "t3.large" : "t3.small"
  
  tags = {
    Environment = local.environment
  }
}
```

### Dynamic Blocks

```hcl
variable "ingress_rules" {
  type = list(object({
    port        = number
    protocol    = string
    cidr_blocks = list(string)
    description = string
  }))
}

resource "aws_security_group" "app" {
  name        = "${var.project_name}-app-sg"
  description = "Security group for app"
  vpc_id      = aws_vpc.main.id
  
  dynamic "ingress" {
    for_each = var.ingress_rules
    
    content {
      from_port   = ingress.value.port
      to_port     = ingress.value.port
      protocol    = ingress.value.protocol
      cidr_blocks = ingress.value.cidr_blocks
      description = ingress.value.description
    }
  }
  
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}
```

### Key Takeaways

1. **Terraform** provides declarative infrastructure management
2. **State management** is critical - use remote backends
3. **Modules** enable reusable infrastructure patterns
4. **Workspaces** allow managing multiple environments
5. **Dynamic blocks** provide flexibility in resource configuration
6. **Provider agnostic** - works across AWS, Azure, GCP, and more

### Next Steps

- Explore CloudFormation and ARM templates
- Learn about Pulumi and CDK for programmatic IaC
- Study state management and team collaboration

---

## Infrastructure as Code - CloudFormation and ARM Templates

# Infrastructure as Code - CloudFormation and ARM Templates

### Overview

This lesson explores native cloud infrastructure as code tools: AWS CloudFormation and Azure Resource Manager (ARM) templates. These platform-specific tools provide deep integration with their respective cloud providers.

### AWS CloudFormation

### Basic Template Structure

```yaml
# basic-template.yaml
AWSTemplateFormatVersion: '2010-09-09'
Description: 'VPC with public and private subnets'

Parameters:
  ProjectName:
    Type: String
    Description: 'Project name for resource naming'
    Default: 'myproject'
  
  EnvironmentName:
    Type: String
    Description: 'Environment name'
    AllowedValues:
      - development
      - staging
      - production
    Default: development
  
  VpcCIDR:
    Type: String
    Description: 'CIDR block for VPC'
    Default: '10.0.0.0/16'

Mappings:
  EnvironmentConfig:
    development:
      InstanceType: t3.small
      MinSize: 1
      MaxSize: 2
    staging:
      InstanceType: t3.medium
      MinSize: 2
      MaxSize: 4
    production:
      InstanceType: t3.large
      MinSize: 3
      MaxSize: 10

Conditions:
  IsProduction: !Equals [!Ref EnvironmentName, production]
  EnableMultiAZ: !Equals [!Ref EnvironmentName, production]

Resources:
  VPC:
    Type: AWS::EC2::VPC
    Properties:
      CidrBlock: !Ref VpcCIDR
      EnableDnsHostnames: true
      EnableDnsSupport: true
      Tags:
        - Key: Name
          Value: !Sub '${ProjectName}-${EnvironmentName}-vpc'
        - Key: Environment
          Value: !Ref EnvironmentName

  InternetGateway:
    Type: AWS::EC2::InternetGateway
    Properties:
      Tags:
        - Key: Name
          Value: !Sub '${ProjectName}-${EnvironmentName}-igw'

  InternetGatewayAttachment:
    Type: AWS::EC2::VPCGatewayAttachment
    Properties:
      InternetGatewayId: !Ref InternetGateway
      VpcId: !Ref VPC

  PublicSubnet1:
    Type: AWS::EC2::Subnet
    Properties:
      VpcId: !Ref VPC
      AvailabilityZone: !Select [0, !GetAZs '']
      CidrBlock: !Select [0, !Cidr [!Ref VpcCIDR, 4, 8]]
      MapPublicIpOnLaunch: true
      Tags:
        - Key: Name
          Value: !Sub '${ProjectName}-${EnvironmentName}-public-1'

  PublicSubnet2:
    Type: AWS::EC2::Subnet
    Properties:
      VpcId: !Ref VPC
      AvailabilityZone: !Select [1, !GetAZs '']
      CidrBlock: !Select [1, !Cidr [!Ref VpcCIDR, 4, 8]]
      MapPublicIpOnLaunch: true
      Tags:
        - Key: Name
          Value: !Sub '${ProjectName}-${EnvironmentName}-public-2'

Outputs:
  VpcId:
    Description: 'VPC ID'
    Value: !Ref VPC
    Export:
      Name: !Sub '${AWS::StackName}-VpcId'
  
  PublicSubnets:
    Description: 'Public subnet IDs'
    Value: !Join [',', [!Ref PublicSubnet1, !Ref PublicSubnet2]]
    Export:
      Name: !Sub '${AWS::StackName}-PublicSubnets'
```

### ECS Application Stack

```yaml
# ecs-app.yaml
AWSTemplateFormatVersion: '2010-09-09'
Description: 'ECS Fargate application with ALB'

Parameters:
  VpcStackName:
    Type: String
    Description: 'Name of the VPC stack to import values from'
  
  ContainerImage:
    Type: String
    Description: 'Docker image for the container'
  
  ContainerPort:
    Type: Number
    Default: 3000
    Description: 'Port the container listens on'
  
  DesiredCount:
    Type: Number
    Default: 2
    Description: 'Desired number of tasks'

Resources:
  ECSCluster:
    Type: AWS::ECS::Cluster
    Properties:
      ClusterName: !Sub '${AWS::StackName}-cluster'
      ClusterSettings:
        - Name: containerInsights
          Value: enabled

  LogGroup:
    Type: AWS::Logs::LogGroup
    Properties:
      LogGroupName: !Sub '/ecs/${AWS::StackName}'
      RetentionInDays: 14

  TaskExecutionRole:
    Type: AWS::IAM::Role
    Properties:
      AssumeRolePolicyDocument:
        Statement:
          - Effect: Allow
            Principal:
              Service: ecs-tasks.amazonaws.com
            Action: 'sts:AssumeRole'
      ManagedPolicyArns:
        - !Sub 'arn:${AWS::Partition}:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy'
      Policies:
        - PolicyName: SecretsAccess
          PolicyDocument:
            Version: '2012-10-17'
            Statement:
              - Effect: Allow
                Action:
                  - 'secretsmanager:GetSecretValue'
                  - 'kms:Decrypt'
                Resource: '*'

  TaskRole:
    Type: AWS::IAM::Role
    Properties:
      AssumeRolePolicyDocument:
        Statement:
          - Effect: Allow
            Principal:
              Service: ecs-tasks.amazonaws.com
            Action: 'sts:AssumeRole'
      Policies:
        - PolicyName: AppPermissions
          PolicyDocument:
            Version: '2012-10-17'
            Statement:
              - Effect: Allow
                Action:
                  - 's3:GetObject'
                  - 's3:PutObject'
                  - 'dynamodb:*'
                Resource: '*'

  TaskDefinition:
    Type: AWS::ECS::TaskDefinition
    Properties:
      Family: !Sub '${AWS::StackName}-task'
      NetworkMode: awsvpc
      RequiresCompatibilities:
        - FARGATE
      Cpu: '256'
      Memory: '512'
      ExecutionRoleArn: !GetAtt TaskExecutionRole.Arn
      TaskRoleArn: !GetAtt TaskRole.Arn
      ContainerDefinitions:
        - Name: app
          Image: !Ref ContainerImage
          Essential: true
          PortMappings:
            - ContainerPort: !Ref ContainerPort
              Protocol: tcp
          LogConfiguration:
            LogDriver: awslogs
            Options:
              awslogs-group: !Ref LogGroup
              awslogs-region: !Ref AWS::Region
              awslogs-stream-prefix: ecs
          Environment:
            - Name: ENVIRONMENT
              Value: !Ref AWS::StackName
          HealthCheck:
            Command:
              - CMD-SHELL
              - !Sub 'curl -f http://localhost:${ContainerPort}/health || exit 1'
            Interval: 30
            Timeout: 5
            Retries: 3
            StartPeriod: 60

  ALBSecurityGroup:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: 'Security group for Application Load Balancer'
      VpcId:
        Fn::ImportValue: !Sub '${VpcStackName}-VpcId'
      SecurityGroupIngress:
        - IpProtocol: tcp
          FromPort: 80
          ToPort: 80
          CidrIp: 0.0.0.0/0
        - IpProtocol: tcp
          FromPort: 443
          ToPort: 443
          CidrIp: 0.0.0.0/0

  ECSSecurityGroup:
    Type: AWS::EC2::SecurityGroup
    Properties:
      GroupDescription: 'Security group for ECS tasks'
      VpcId:
        Fn::ImportValue: !Sub '${VpcStackName}-VpcId'
      SecurityGroupIngress:
        - IpProtocol: tcp
          FromPort: !Ref ContainerPort
          ToPort: !Ref ContainerPort
          SourceSecurityGroupId: !Ref ALBSecurityGroup

  LoadBalancer:
    Type: AWS::ElasticLoadBalancingV2::LoadBalancer
    Properties:
      Name: !Sub '${AWS::StackName}-alb'
      Scheme: internet-facing
      Type: application
      Subnets: !Split
        - ','
        - Fn::ImportValue: !Sub '${VpcStackName}-PublicSubnets'
      SecurityGroups:
        - !Ref ALBSecurityGroup

  TargetGroup:
    Type: AWS::ElasticLoadBalancingV2::TargetGroup
    Properties:
      Name: !Sub '${AWS::StackName}-tg'
      Port: !Ref ContainerPort
      Protocol: HTTP
      TargetType: ip
      VpcId:
        Fn::ImportValue: !Sub '${VpcStackName}-VpcId'
      HealthCheckEnabled: true
      HealthCheckPath: /health
      HealthCheckProtocol: HTTP
      HealthCheckIntervalSeconds: 30
      HealthyThresholdCount: 2
      UnhealthyThresholdCount: 3
      Matcher:
        HttpCode: '200'

  Listener:
    Type: AWS::ElasticLoadBalancingV2::Listener
    Properties:
      LoadBalancerArn: !Ref LoadBalancer
      Port: 80
      Protocol: HTTP
      DefaultActions:
        - Type: forward
          TargetGroupArn: !Ref TargetGroup

  ECSService:
    Type: AWS::ECS::Service
    DependsOn: Listener
    Properties:
      ServiceName: !Sub '${AWS::StackName}-service'
      Cluster: !Ref ECSCluster
      TaskDefinition: !Ref TaskDefinition
      DesiredCount: !Ref DesiredCount
      LaunchType: FARGATE
      NetworkConfiguration:
        AwsvpcConfiguration:
          AssignPublicIp: DISABLED
          Subnets: !Split
            - ','
            - Fn::ImportValue: !Sub '${VpcStackName}-PrivateSubnets'
          SecurityGroups:
            - !Ref ECSSecurityGroup
      LoadBalancers:
        - ContainerName: app
          ContainerPort: !Ref ContainerPort
          TargetGroupArn: !Ref TargetGroup
      DeploymentConfiguration:
        MaximumPercent: 200
        MinimumHealthyPercent: 100
        DeploymentCircuitBreaker:
          Enable: true
          Rollback: true

  AutoScalingTarget:
    Type: AWS::ApplicationAutoScaling::ScalableTarget
    Properties:
      MaxCapacity: 10
      MinCapacity: 2
      ResourceId: !Sub 'service/${ECSCluster}/${ECSService.Name}'
      ScalableDimension: ecs:service:DesiredCount
      ServiceNamespace: ecs
      RoleARN: !Sub 'arn:${AWS::Partition}:iam::${AWS::AccountId}:role/aws-service-role/ecs.application-autoscaling.amazonaws.com/AWSServiceRoleForApplicationAutoScaling_ECSService'

  AutoScalingPolicy:
    Type: AWS::ApplicationAutoScaling::ScalingPolicy
    Properties:
      PolicyName: !Sub '${AWS::StackName}-cpu-scaling'
      PolicyType: TargetTrackingScaling
      ScalingTargetId: !Ref AutoScalingTarget
      TargetTrackingScalingPolicyConfiguration:
        PredefinedMetricSpecification:
          PredefinedMetricType: ECSServiceAverageCPUUtilization
        TargetValue: 70.0

Outputs:
  LoadBalancerDNS:
    Description: 'Load Balancer DNS name'
    Value: !GetAtt LoadBalancer.DNSName
  
  ServiceName:
    Description: 'ECS Service name'
    Value: !GetAtt ECSService.Name
```

### CDK with TypeScript

```typescript
// lib/vpc-stack.ts
import * as cdk from 'aws-cdk-lib';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import { Construct } from 'constructs';

export class VpcStack extends cdk.Stack {
  public readonly vpc: ec2.Vpc;

  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    this.vpc = new ec2.Vpc(this, 'MainVPC', {
      maxAzs: 2,
      natGateways: 1,
      subnetConfiguration: [
        {
          cidrMask: 24,
          name: 'Public',
          subnetType: ec2.SubnetType.PUBLIC,
        },
        {
          cidrMask: 24,
          name: 'Private',
          subnetType: ec2.SubnetType.PRIVATE_WITH_EGRESS,
        },
        {
          cidrMask: 28,
          name: 'Isolated',
          subnetType: ec2.SubnetType.PRIVATE_ISOLATED,
        },
      ],
    });

    // Add VPC Flow Logs
    this.vpc.addFlowLog('FlowLog', {
      destination: ec2.FlowLogDestination.toCloudWatchLogs(),
    });

    new cdk.CfnOutput(this, 'VpcId', {
      value: this.vpc.vpcId,
      exportName: `${this.stackName}-VpcId`,
    });
  }
}

// lib/ecs-stack.ts
import * as cdk from 'aws-cdk-lib';
import * as ecs from 'aws-cdk-lib/aws-ecs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as elbv2 from 'aws-cdk-lib/aws-elasticloadbalancingv2';
import * as logs from 'aws-cdk-lib/aws-logs';
import { Construct } from 'constructs';

interface EcsStackProps extends cdk.StackProps {
  vpc: ec2.Vpc;
}

export class EcsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: EcsStackProps) {
    super(scope, id, props);

    // ECS Cluster
    const cluster = new ecs.Cluster(this, 'Cluster', {
      vpc: props.vpc,
      containerInsights: true,
    });

    // Fargate Task Definition
    const taskDefinition = new ecs.FargateTaskDefinition(this, 'TaskDef', {
      memoryLimitMiB: 512,
      cpu: 256,
    });

    const container = taskDefinition.addContainer('app', {
      image: ecs.ContainerImage.fromRegistry('nginx:latest'),
      logging: ecs.LogDrivers.awsLogs({
        streamPrefix: 'ecs',
        logRetention: logs.RetentionDays.ONE_WEEK,
      }),
      portMappings: [{
        containerPort: 80,
        protocol: ecs.Protocol.TCP,
      }],
      healthCheck: {
        command: ['CMD-SHELL', 'curl -f http://localhost/health || exit 1'],
        interval: cdk.Duration.seconds(30),
        timeout: cdk.Duration.seconds(5),
        retries: 3,
        startPeriod: cdk.Duration.seconds(60),
      },
    });

    // Application Load Balancer
    const alb = new elbv2.ApplicationLoadBalancer(this, 'ALB', {
      vpc: props.vpc,
      internetFacing: true,
    });

    const listener = alb.addListener('Listener', {
      port: 80,
      open: true,
    });

    // Fargate Service
    const service = new ecs.FargateService(this, 'Service', {
      cluster,
      taskDefinition,
      desiredCount: 2,
      circuitBreaker: {
        rollback: true,
      },
    });

    listener.addTargets('ECS', {
      port: 80,
      targets: [service],
      healthCheck: {
        path: '/health',
        interval: cdk.Duration.seconds(30),
      },
    });

    // Auto Scaling
    const scaling = service.autoScaleTaskCount({
      minCapacity: 2,
      maxCapacity: 10,
    });

    scaling.scaleOnCpuUtilization('CpuScaling', {
      targetUtilizationPercent: 70,
    });

    new cdk.CfnOutput(this, 'LoadBalancerDNS', {
      value: alb.loadBalancerDnsName,
    });
  }
}
```

### Azure ARM Templates

### Basic Template Structure

```json
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "projectName": {
      "type": "string",
      "metadata": {
        "description": "Project name for resource naming"
      }
    },
    "environment": {
      "type": "string",
      "defaultValue": "development",
      "allowedValues": [
        "development",
        "staging",
        "production"
      ]
    },
    "location": {
      "type": "string",
      "defaultValue": "[resourceGroup().location]"
    }
  },
  "variables": {
    "vnetName": "[concat(parameters('projectName'), '-vnet')]",
    "appSubnetName": "app-subnet",
    "dataSubnetName": "data-subnet",
    "nsgName": "[concat(parameters('projectName'), '-nsg')]"
  },
  "resources": [
    {
      "type": "Microsoft.Network/networkSecurityGroups",
      "apiVersion": "2021-02-01",
      "name": "[variables('nsgName')]",
      "location": "[parameters('location')]",
      "properties": {
        "securityRules": [
          {
            "name": "AllowHTTP",
            "properties": {
              "protocol": "Tcp",
              "sourcePortRange": "*",
              "destinationPortRange": "80",
              "sourceAddressPrefix": "*",
              "destinationAddressPrefix": "*",
              "access": "Allow",
              "priority": 100,
              "direction": "Inbound"
            }
          },
          {
            "name": "AllowHTTPS",
            "properties": {
              "protocol": "Tcp",
              "sourcePortRange": "*",
              "destinationPortRange": "443",
              "sourceAddressPrefix": "*",
              "destinationAddressPrefix": "*",
              "access": "Allow",
              "priority": 110,
              "direction": "Inbound"
            }
          }
        ]
      }
    },
    {
      "type": "Microsoft.Network/virtualNetworks",
      "apiVersion": "2021-02-01",
      "name": "[variables('vnetName')]",
      "location": "[parameters('location')]",
      "dependsOn": [
        "[resourceId('Microsoft.Network/networkSecurityGroups', variables('nsgName'))]"
      ],
      "properties": {
        "addressSpace": {
          "addressPrefixes": [
            "10.0.0.0/16"
          ]
        },
        "subnets": [
          {
            "name": "[variables('appSubnetName')]",
            "properties": {
              "addressPrefix": "10.0.1.0/24",
              "networkSecurityGroup": {
                "id": "[resourceId('Microsoft.Network/networkSecurityGroups', variables('nsgName'))]"
              }
            }
          },
          {
            "name": "[variables('dataSubnetName')]",
            "properties": {
              "addressPrefix": "10.0.2.0/24",
              "serviceEndpoints": [
                {
                  "service": "Microsoft.Sql"
                },
                {
                  "service": "Microsoft.Storage"
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "outputs": {
    "vnetId": {
      "type": "string",
      "value": "[resourceId('Microsoft.Network/virtualNetworks', variables('vnetName'))]"
    },
    "appSubnetId": {
      "type": "string",
      "value": "[resourceId('Microsoft.Network/virtualNetworks/subnets', variables('vnetName'), variables('appSubnetName'))]"
    }
  }
}
```

### App Service with Database

```json
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "projectName": {
      "type": "string"
    },
    "environment": {
      "type": "string",
      "defaultValue": "development"
    },
    "appServicePlanSku": {
      "type": "string",
      "defaultValue": "B1",
      "allowedValues": ["B1", "B2", "S1", "S2", "P1v2", "P2v2"]
    },
    "sqlAdministratorLogin": {
      "type": "string"
    },
    "sqlAdministratorPassword": {
      "type": "securestring"
    }
  },
  "variables": {
    "appServicePlanName": "[concat(parameters('projectName'), '-plan')]",
    "webAppName": "[concat(parameters('projectName'), '-app-', uniqueString(resourceGroup().id))]",
    "sqlServerName": "[concat(parameters('projectName'), '-sql-', uniqueString(resourceGroup().id))]",
    "databaseName": "[concat(parameters('projectName'), '-db')]",
    "keyVaultName": "[concat(parameters('projectName'), '-kv-', uniqueString(resourceGroup().id))]",
    "appInsightsName": "[concat(parameters('projectName'), '-ai')]"
  },
  "resources": [
    {
      "type": "Microsoft.Web/serverfarms",
      "apiVersion": "2021-02-01",
      "name": "[variables('appServicePlanName')]",
      "location": "[resourceGroup().location]",
      "sku": {
        "name": "[parameters('appServicePlanSku')]"
      },
      "kind": "linux",
      "properties": {
        "reserved": true
      }
    },
    {
      "type": "Microsoft.Web/sites",
      "apiVersion": "2021-02-01",
      "name": "[variables('webAppName')]",
      "location": "[resourceGroup().location]",
      "dependsOn": [
        "[resourceId('Microsoft.Web/serverfarms', variables('appServicePlanName'))]",
        "[resourceId('Microsoft.Insights/components', variables('appInsightsName'))]"
      ],
      "identity": {
        "type": "SystemAssigned"
      },
      "properties": {
        "serverFarmId": "[resourceId('Microsoft.Web/serverfarms', variables('appServicePlanName'))]",
        "siteConfig": {
          "linuxFxVersion": "NODE|18-lts",
          "alwaysOn": true,
          "appSettings": [
            {
              "name": "APPINSIGHTS_INSTRUMENTATIONKEY",
              "value": "[reference(resourceId('Microsoft.Insights/components', variables('appInsightsName'))).InstrumentationKey]"
            },
            {
              "name": "ENVIRONMENT",
              "value": "[parameters('environment')]"
            }
          ],
          "connectionStrings": [
            {
              "name": "DefaultConnection",
              "connectionString": "[concat('Server=tcp:', reference(resourceId('Microsoft.Sql/servers', variables('sqlServerName'))).fullyQualifiedDomainName, ',1433;Initial Catalog=', variables('databaseName'), ';User Id=', parameters('sqlAdministratorLogin'), ';Password=', parameters('sqlAdministratorPassword'), ';')]",
              "type": "SQLAzure"
            }
          ]
        }
      }
    },
    {
      "type": "Microsoft.Sql/servers",
      "apiVersion": "2021-05-01-preview",
      "name": "[variables('sqlServerName')]",
      "location": "[resourceGroup().location]",
      "properties": {
        "administratorLogin": "[parameters('sqlAdministratorLogin')]",
        "administratorLoginPassword": "[parameters('sqlAdministratorPassword')]",
        "version": "12.0"
      }
    },
    {
      "type": "Microsoft.Sql/servers/databases",
      "apiVersion": "2021-05-01-preview",
      "name": "[concat(variables('sqlServerName'), '/', variables('databaseName'))]",
      "location": "[resourceGroup().location]",
      "dependsOn": [
        "[resourceId('Microsoft.Sql/servers', variables('sqlServerName'))]"
      ],
      "sku": {
        "name": "Basic",
        "tier": "Basic"
      },
      "properties": {
        "collation": "SQL_Latin1_General_CP1_CI_AS",
        "maxSizeBytes": 2147483648
      }
    },
    {
      "type": "Microsoft.Insights/components",
      "apiVersion": "2020-02-02",
      "name": "[variables('appInsightsName')]",
      "location": "[resourceGroup().location]",
      "kind": "web",
      "properties": {
        "Application_Type": "web"
      }
    }
  ],
  "outputs": {
    "webAppUrl": {
      "type": "string",
      "value": "[concat('https://', reference(resourceId('Microsoft.Web/sites', variables('webAppName'))).defaultHostName)]"
    },
    "sqlServerFqdn": {
      "type": "string",
      "value": "[reference(resourceId('Microsoft.Sql/servers', variables('sqlServerName'))).fullyQualifiedDomainName]"
    }
  }
}
```

### Bicep (Modern ARM Alternative)

```bicep
// main.bicep
param projectName string
param environment string = 'development'
param location string = resourceGroup().location

var appServicePlanName = '${projectName}-plan'
var webAppName = '${projectName}-app-${uniqueString(resourceGroup().id)}'

resource appServicePlan 'Microsoft.Web/serverfarms@2021-02-01' = {
  name: appServicePlanName
  location: location
  sku: {
    name: 'B1'
    tier: 'Basic'
  }
  kind: 'linux'
  properties: {
    reserved: true
  }
}

resource webApp 'Microsoft.Web/sites@2021-02-01' = {
  name: webAppName
  location: location
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    serverFarmId: appServicePlan.id
    siteConfig: {
      linuxFxVersion: 'NODE|18-lts'
      alwaysOn: true
      appSettings: [
        {
          name: 'ENVIRONMENT'
          value: environment
        }
      ]
    }
  }
}

output webAppUrl string = 'https://${webApp.properties.defaultHostName}'
```

### Deployment and Management

### CloudFormation CLI

```bash
# Validate template
aws cloudformation validate-template \
  --template-body file://template.yaml

# Create stack
aws cloudformation create-stack \
  --stack-name my-stack \
  --template-body file://template.yaml \
  --parameters ParameterKey=ProjectName,ParameterValue=myproject \
  --capabilities CAPABILITY_IAM

# Update stack
aws cloudformation update-stack \
  --stack-name my-stack \
  --template-body file://template.yaml \
  --parameters ParameterKey=ProjectName,UsePreviousValue=true

# Delete stack
aws cloudformation delete-stack --stack-name my-stack

# Describe stack
aws cloudformation describe-stacks --stack-name my-stack

# List stack resources
aws cloudformation list-stack-resources --stack-name my-stack
```

### ARM Template Deployment

```bash
# Validate template
az deployment group validate \
  --resource-group myResourceGroup \
  --template-file template.json \
  --parameters parameters.json

# Deploy template
az deployment group create \
  --resource-group myResourceGroup \
  --template-file template.json \
  --parameters parameters.json

# Deploy with inline parameters
az deployment group create \
  --resource-group myResourceGroup \
  --template-file template.json \
  --parameters projectName=myproject environment=production

# What-if deployment
az deployment group what-if \
  --resource-group myResourceGroup \
  --template-file template.json \
  --parameters parameters.json

# Delete deployment
az deployment group delete \
  --resource-group myResourceGroup \
  --name myDeployment
```

### Key Takeaways

1. **CloudFormation** provides native AWS infrastructure management with YAML/JSON
2. **ARM templates** offer Azure-native infrastructure as code
3. **CDK and Bicep** provide programmatic alternatives to JSON/YAML
4. **Stack/deployment management** enables versioned infrastructure changes
5. **Cross-stack references** allow modular infrastructure design

### Next Steps

- Explore GitOps workflows
- Learn about policy as code
- Study multi-cloud strategies

---

## GitOps and Configuration Management

# GitOps and Configuration Management

### Overview

GitOps is a paradigm for managing infrastructure and applications where Git serves as the single source of truth. This lesson covers GitOps principles, tools, and configuration management best practices.

### GitOps Principles

### Core Concepts

1. **Declarative Configuration**: Entire system described declaratively
2. **Versioned and Immutable**: Configuration stored in Git
3. **Pulled Automatically**: Changes pulled and applied automatically
4. **Continuously Reconciled**: Actual state continuously reconciled with desired state

### GitOps Workflow

```mermaid
graph LR
    A[Developer] -->|Push| B[Git Repository]
    B -->|Webhook/Poll| C[GitOps Operator]
    C -->|Apply| D[Kubernetes Cluster]
    D -->|Report Status| C
    C -->|Update Status| B
```

### ArgoCD

### Installation

```yaml
# argocd-install.yaml
apiVersion: v1
kind: Namespace
metadata:
  name: argocd
---
apiVersion: v1
kind: Secret
metadata:
  name: argocd-secret
  namespace: argocd
type: Opaque
```

```bash
# Install ArgoCD
kubectl create namespace argocd
kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml

# Access ArgoCD UI
kubectl port-forward svc/argocd-server -n argocd 8080:443

# Get admin password
kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d
```

### Application Manifest

```yaml
# application.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: myapp
  namespace: argocd
  # Finalizer that ensures app is deleted when application is deleted
  finalizers:
    - resources-finalizer.argocd.argoproj.io
spec:
  project: default
  
  source:
    repoURL: https://github.com/myorg/myapp
    targetRevision: HEAD
    path: kubernetes/overlays/production
    
    # For Helm charts
    helm:
      valueFiles:
        - values-production.yaml
      parameters:
        - name: image.tag
          value: v1.2.3
  
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  
  syncPolicy:
    automated:
      prune: true      # Delete resources not in Git
      selfHeal: true   # Reconcile drift
      allowEmpty: false
    
    syncOptions:
      - CreateNamespace=true
      - PrunePropagationPolicy=foreground
      - PruneLast=true
    
    retry:
      limit: 5
      backoff:
        duration: 5s
        factor: 2
        maxDuration: 3m
  
  # Ignore differences in certain fields
  ignoreDifferences:
    - group: apps
      kind: Deployment
      jsonPointers:
        - /spec/replicas
```

### Multi-Environment Setup

```yaml
# app-of-apps.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: app-of-apps
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/myorg/gitops-apps
    targetRevision: HEAD
    path: environments
  destination:
    server: https://kubernetes.default.svc
    namespace: argocd
  syncPolicy:
    automated:
      prune: true
      selfHeal: true

# environments/development.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: myapp-dev
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/myorg/myapp
    targetRevision: develop
    path: kubernetes/overlays/development
  destination:
    server: https://kubernetes.default.svc
    namespace: development
  syncPolicy:
    automated:
      prune: true
      selfHeal: true

# environments/production.yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: myapp-prod
  namespace: argocd
spec:
  project: default
  source:
    repoURL: https://github.com/myorg/myapp
    targetRevision: main
    path: kubernetes/overlays/production
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  syncPolicy:
    automated:
      prune: false  # Manual deletion in production
      selfHeal: true
```

### ArgoCD CLI

```bash
# Login
argocd login localhost:8080

# Create application
argocd app create myapp \
  --repo https://github.com/myorg/myapp \
  --path kubernetes/overlays/production \
  --dest-server https://kubernetes.default.svc \
  --dest-namespace production

# Sync application
argocd app sync myapp

# Get application status
argocd app get myapp

# List applications
argocd app list

# Delete application
argocd app delete myapp
```

### Flux CD

### Installation

```bash
# Install Flux CLI
brew install fluxcd/tap/flux

# Check prerequisites
flux check --pre

# Bootstrap Flux
export GITHUB_TOKEN=<your-token>
flux bootstrap github \
  --owner=myorg \
  --repository=fleet-infra \
  --branch=main \
  --path=./clusters/production \
  --personal
```

### GitRepository Source

```yaml
# sources/myapp.yaml
apiVersion: source.toolkit.fluxcd.io/v1beta2
kind: GitRepository
metadata:
  name: myapp
  namespace: flux-system
spec:
  interval: 1m
  url: https://github.com/myorg/myapp
  ref:
    branch: main
  secretRef:
    name: github-credentials
  ignore: |
    # exclude all
    /*
    # include kubernetes directory
    !/kubernetes/
```

### Kustomization

```yaml
# kustomizations/myapp.yaml
apiVersion: kustomize.toolkit.fluxcd.io/v1beta2
kind: Kustomization
metadata:
  name: myapp
  namespace: flux-system
spec:
  interval: 10m
  targetNamespace: production
  sourceRef:
    kind: GitRepository
    name: myapp
  path: ./kubernetes/overlays/production
  prune: true
  wait: true
  timeout: 5m
  
  # Health checks
  healthChecks:
    - apiVersion: apps/v1
      kind: Deployment
      name: myapp
      namespace: production
  
  # Dependencies
  dependsOn:
    - name: infrastructure
  
  # Post-build variable substitution
  postBuild:
    substitute:
      cluster_name: "production-cluster"
      environment: "production"
    substituteFrom:
      - kind: ConfigMap
        name: cluster-vars
```

### HelmRelease

```yaml
# helmreleases/nginx.yaml
apiVersion: source.toolkit.fluxcd.io/v1beta2
kind: HelmRepository
metadata:
  name: bitnami
  namespace: flux-system
spec:
  interval: 24h
  url: https://charts.bitnami.com/bitnami
---
apiVersion: helm.toolkit.fluxcd.io/v2beta1
kind: HelmRelease
metadata:
  name: nginx
  namespace: production
spec:
  interval: 10m
  chart:
    spec:
      chart: nginx
      version: '>=13.0.0 <14.0.0'
      sourceRef:
        kind: HelmRepository
        name: bitnami
        namespace: flux-system
  
  values:
    replicaCount: 3
    service:
      type: LoadBalancer
    
    resources:
      requests:
        memory: "256Mi"
        cpu: "100m"
      limits:
        memory: "512Mi"
        cpu: "500m"
  
  # Rollback on failure
  install:
    remediation:
      retries: 3
  
  upgrade:
    remediation:
      retries: 3
      remediateLastFailure: true
```

### Configuration Management

### Kustomize

```yaml
# base/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 2
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
        - name: app
          image: myapp:latest
          ports:
            - containerPort: 8080
          env:
            - name: ENVIRONMENT
              value: base

# overlays/development/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
  - ../../base
namePrefix: dev-
namespace: development
commonLabels:
  environment: development
  
patches:
  - patch: |-
      - op: replace
        path: /spec/replicas
        value: 1
    target:
      kind: Deployment
      name: myapp

images:
  - name: myapp
    newName: myapp
    newTag: develop

configMapGenerator:
  - name: app-config
    literals:
      - LOG_LEVEL=debug
      - FEATURE_FLAGS=all

# overlays/production/kustomization.yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
  - ../../base
  - hpa.yaml
  - pdb.yaml
namePrefix: prod-
namespace: production
commonLabels:
  environment: production

patches:
  - patch: |-
      - op: replace
        path: /spec/replicas
        value: 5
      - op: add
        path: /spec/template/spec/containers/0/resources
        value:
          requests:
            memory: "256Mi"
            cpu: "200m"
          limits:
            memory: "512Mi"
            cpu: "500m"
    target:
      kind: Deployment
      name: myapp

images:
  - name: myapp
    newName: myapp
    newTag: v1.2.3

configMapGenerator:
  - name: app-config
    literals:
      - LOG_LEVEL=info
      - FEATURE_FLAGS=stable
```

### Helm with GitOps

```yaml
# Chart.yaml
apiVersion: v2
name: myapp
version: 1.0.0
appVersion: "1.2.3"

# values.yaml
replicaCount: 2

image:
  repository: myapp
  tag: latest
  pullPolicy: IfNotPresent

service:
  type: ClusterIP
  port: 80

resources:
  requests:
    memory: "128Mi"
    cpu: "100m"
  limits:
    memory: "256Mi"
    cpu: "200m"

autoscaling:
  enabled: false
  minReplicas: 2
  maxReplicas: 10
  targetCPUUtilizationPercentage: 70

# values-production.yaml
replicaCount: 5

image:
  tag: v1.2.3

service:
  type: LoadBalancer

resources:
  requests:
    memory: "256Mi"
    cpu: "200m"
  limits:
    memory: "512Mi"
    cpu: "500m"

autoscaling:
  enabled: true
  minReplicas: 3
  maxReplicas: 20
  targetCPUUtilizationPercentage: 70
```

### Secrets Management

### Sealed Secrets

```bash
# Install Sealed Secrets controller
kubectl apply -f https://github.com/bitnami-labs/sealed-secrets/releases/download/v0.18.0/controller.yaml

# Install kubeseal CLI
brew install kubeseal

# Create sealed secret
kubectl create secret generic mysecret \
  --from-literal=password=supersecret \
  --dry-run=client -o yaml | \
  kubeseal -o yaml > sealed-secret.yaml

# Apply sealed secret
kubectl apply -f sealed-secret.yaml
```

```yaml
# sealed-secret.yaml (safe to commit)
apiVersion: bitnami.com/v1alpha1
kind: SealedSecret
metadata:
  name: mysecret
  namespace: production
spec:
  encryptedData:
    password: AgBy3i4OJSWK+PiTySYZZA9rO43cGDEq...
  template:
    metadata:
      name: mysecret
      namespace: production
```

### External Secrets Operator

```yaml
# external-secret.yaml
apiVersion: external-secrets.io/v1beta1
kind: SecretStore
metadata:
  name: aws-secrets-manager
  namespace: production
spec:
  provider:
    aws:
      service: SecretsManager
      region: us-east-1
      auth:
        jwt:
          serviceAccountRef:
            name: external-secrets
---
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: app-secrets
  namespace: production
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: aws-secrets-manager
    kind: SecretStore
  
  target:
    name: app-secrets
    creationPolicy: Owner
  
  data:
    - secretKey: database-password
      remoteRef:
        key: production/database
        property: password
    
    - secretKey: api-key
      remoteRef:
        key: production/api-keys
        property: stripe-key
```

### Progressive Delivery

### Flagger Canary Deployment

```yaml
# canary.yaml
apiVersion: flagger.app/v1beta1
kind: Canary
metadata:
  name: myapp
  namespace: production
spec:
  targetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  
  service:
    port: 80
    targetPort: 8080
  
  analysis:
    interval: 1m
    threshold: 5
    maxWeight: 50
    stepWeight: 10
    
    metrics:
      - name: request-success-rate
        thresholdRange:
          min: 99
        interval: 1m
      
      - name: request-duration
        thresholdRange:
          max: 500
        interval: 1m
    
    webhooks:
      - name: load-test
        url: http://flagger-loadtester/
        timeout: 5s
        metadata:
          type: cmd
          cmd: "hey -z 1m -q 10 -c 2 http://myapp-canary:80/"
```

### Monitoring and Alerts

### GitOps Notifications

```yaml
# notification.yaml
apiVersion: notification.toolkit.fluxcd.io/v1beta1
kind: Provider
metadata:
  name: slack
  namespace: flux-system
spec:
  type: slack
  channel: gitops-alerts
  secretRef:
    name: slack-webhook
---
apiVersion: notification.toolkit.fluxcd.io/v1beta1
kind: Alert
metadata:
  name: myapp-alerts
  namespace: flux-system
spec:
  providerRef:
    name: slack
  
  eventSeverity: info
  
  eventSources:
    - kind: GitRepository
      name: myapp
    - kind: Kustomization
      name: myapp
  
  summary: "MyApp deployment notifications"
```

### Key Takeaways

1. **GitOps** uses Git as single source of truth for infrastructure
2. **ArgoCD and Flux** are leading GitOps tools for Kubernetes
3. **Kustomize and Helm** manage configuration variations
4. **Sealed Secrets** enable safe secret storage in Git
5. **Progressive delivery** reduces deployment risk

### Next Steps

- Explore SRE principles
- Learn about policy as code
- Study disaster recovery strategies

---

## Site Reliability Engineering (SRE)

# Site Reliability Engineering (SRE)

### Overview

Site Reliability Engineering (SRE) is Google's approach to service management that applies software engineering principles to infrastructure and operations problems. This lesson covers SRE fundamentals, practices, and implementation strategies.

### SRE Fundamentals

### SLIs, SLOs, and SLAs

**Service Level Indicators (SLIs)**: Quantitative measures of service behavior

```python
# sli_calculator.py
from dataclasses import dataclass
from typing import List
import time

@dataclass
class Request:
    timestamp: float
    duration_ms: float
    status_code: int
    success: bool

class SLICalculator:
    def __init__(self):
        self.requests: List[Request] = []
    
    def record_request(self, duration_ms: float, status_code: int):
        """Record a request for SLI calculation"""
        request = Request(
            timestamp=time.time(),
            duration_ms=duration_ms,
            status_code=status_code,
            success=200 <= status_code < 500
        )
        self.requests.append(request)
    
    def availability_sli(self, window_seconds: int = 3600) -> float:
        """Calculate availability SLI (success rate)"""
        cutoff = time.time() - window_seconds
        recent_requests = [r for r in self.requests if r.timestamp >= cutoff]
        
        if not recent_requests:
            return 1.0
        
        successful = sum(1 for r in recent_requests if r.success)
        return successful / len(recent_requests)
    
    def latency_sli(self, threshold_ms: float, window_seconds: int = 3600) -> float:
        """Calculate latency SLI (requests under threshold)"""
        cutoff = time.time() - window_seconds
        recent_requests = [r for r in self.requests if r.timestamp >= cutoff and r.success]
        
        if not recent_requests:
            return 1.0
        
        under_threshold = sum(1 for r in recent_requests if r.duration_ms <= threshold_ms)
        return under_threshold / len(recent_requests)
    
    def percentile_latency(self, percentile: float, window_seconds: int = 3600) -> float:
        """Calculate latency percentile"""
        cutoff = time.time() - window_seconds
        recent_requests = [r for r in self.requests if r.timestamp >= cutoff and r.success]
        
        if not recent_requests:
            return 0.0
        
        latencies = sorted([r.duration_ms for r in recent_requests])
        index = int(len(latencies) * percentile / 100)
        return latencies[min(index, len(latencies) - 1)]

# Usage
sli = SLICalculator()

# Record requests
sli.record_request(duration_ms=45, status_code=200)
sli.record_request(duration_ms=120, status_code=200)
sli.record_request(duration_ms=35, status_code=500)

# Calculate SLIs
availability = sli.availability_sli(window_seconds=3600)
print(f"Availability SLI: {availability * 100:.2f}%")

latency_sli = sli.latency_sli(threshold_ms=100, window_seconds=3600)
print(f"Latency SLI (< 100ms): {latency_sli * 100:.2f}%")

p95 = sli.percentile_latency(95, window_seconds=3600)
p99 = sli.percentile_latency(99, window_seconds=3600)
print(f"P95 latency: {p95:.2f}ms")
print(f"P99 latency: {p99:.2f}ms")
```

**Service Level Objectives (SLOs)**: Target values or ranges for SLIs

```python
# slo_manager.py
from dataclasses import dataclass
from enum import Enum
from typing import Optional

class SLOType(Enum):
    AVAILABILITY = "availability"
    LATENCY = "latency"
    THROUGHPUT = "throughput"

@dataclass
class SLO:
    name: str
    slo_type: SLOType
    target: float  # e.g., 0.999 (99.9%)
    window_days: int  # e.g., 30 days
    
    def error_budget_remaining(self, current_sli: float) -> float:
        """Calculate remaining error budget"""
        error_budget = 1.0 - self.target
        errors_consumed = 1.0 - current_sli
        return max(0, error_budget - errors_consumed)
    
    def error_budget_percentage(self, current_sli: float) -> float:
        """Calculate error budget as percentage"""
        error_budget = 1.0 - self.target
        remaining = self.error_budget_remaining(current_sli)
        return (remaining / error_budget) * 100 if error_budget > 0 else 100

# Define SLOs
availability_slo = SLO(
    name="API Availability",
    slo_type=SLOType.AVAILABILITY,
    target=0.999,  # 99.9%
    window_days=30
)

latency_slo = SLO(
    name="API Latency P95",
    slo_type=SLOType.LATENCY,
    target=0.95,  # 95% of requests < 100ms
    window_days=30
)

# Check error budget
current_availability = 0.9985
remaining = availability_slo.error_budget_percentage(current_availability)
print(f"Error budget remaining: {remaining:.2f}%")

if remaining < 20:
    print("⚠️ Error budget low - slow down deployments!")
elif remaining < 50:
    print("⚡ Error budget moderate - proceed with caution")
else:
    print("✅ Error budget healthy - safe to deploy")
```

**Service Level Agreements (SLAs)**: Contractual obligations with consequences

```python
# sla_calculator.py
from decimal import Decimal

def calculate_sla_credits(availability: float, revenue: Decimal) -> dict:
    """Calculate SLA credits based on availability"""
    if availability >= 0.999:  # 99.9%
        credit_percentage = 0
    elif availability >= 0.99:  # 99.0-99.9%
        credit_percentage = 10
    elif availability >= 0.95:  # 95.0-99.0%
        credit_percentage = 25
    else:  # < 95.0%
        credit_percentage = 50
    
    credit_amount = revenue * Decimal(credit_percentage / 100)
    
    return {
        'availability': availability,
        'credit_percentage': credit_percentage,
        'credit_amount': credit_amount,
        'net_revenue': revenue - credit_amount
    }

# Example
monthly_revenue = Decimal('100000.00')
measured_availability = 0.985

result = calculate_sla_credits(measured_availability, monthly_revenue)
print(f"Availability: {result['availability'] * 100:.2f}%")
print(f"Credit: {result['credit_percentage']}% (${result['credit_amount']:,.2f})")
print(f"Net Revenue: ${result['net_revenue']:,.2f}")
```

### Error Budget Policy

```python
# error_budget_policy.py
from dataclasses import dataclass
from typing import List

@dataclass
class ErrorBudgetPolicy:
    """Define actions based on error budget status"""
    slo_target: float
    window_days: int
    
    def get_policy_action(self, error_budget_remaining: float) -> dict:
        """Determine action based on error budget"""
        if error_budget_remaining >= 75:
            return {
                'status': 'healthy',
                'deployment_frequency': 'normal',
                'allowed_actions': [
                    'Normal deployments',
                    'Feature releases',
                    'Experimental changes',
                    'Canary deployments'
                ],
                'required_reviews': 1
            }
        elif error_budget_remaining >= 50:
            return {
                'status': 'moderate',
                'deployment_frequency': 'reduced',
                'allowed_actions': [
                    'Critical bug fixes',
                    'Security patches',
                    'Gradual rollouts only'
                ],
                'required_reviews': 2
            }
        elif error_budget_remaining >= 25:
            return {
                'status': 'low',
                'deployment_frequency': 'minimal',
                'allowed_actions': [
                    'Emergency fixes only',
                    'Rollbacks',
                    'Incident response'
                ],
                'required_reviews': 3,
                'additional_requirements': [
                    'SRE approval required',
                    'Post-deployment validation',
                    'Increased monitoring'
                ]
            }
        else:
            return {
                'status': 'depleted',
                'deployment_frequency': 'freeze',
                'allowed_actions': [
                    'Critical security fixes only',
                    'Rollbacks'
                ],
                'required_reviews': 4,
                'additional_requirements': [
                    'VP Engineering approval',
                    'Root cause analysis required',
                    'Reliability improvements mandatory',
                    'Incident review'
                ]
            }

# Usage
policy = ErrorBudgetPolicy(slo_target=0.999, window_days=30)

# Check with 45% error budget remaining
action = policy.get_policy_action(error_budget_remaining=45)
print(f"Status: {action['status']}")
print(f"Allowed actions: {', '.join(action['allowed_actions'])}")
print(f"Required reviews: {action['required_reviews']}")
```

### Toil Reduction

### Automating Manual Work

```python
# toil_automation.py
import logging
from typing import Callable, Any
import functools
import time

def retry_with_backoff(max_retries: int = 3, backoff_seconds: int = 1):
    """Decorator to retry failed operations"""
    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        def wrapper(*args, **kwargs) -> Any:
            for attempt in range(max_retries):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_retries - 1:
                        logging.error(f"Failed after {max_retries} attempts: {e}")
                        raise
                    
                    wait_time = backoff_seconds * (2 ** attempt)
                    logging.warning(f"Attempt {attempt + 1} failed, retrying in {wait_time}s")
                    time.sleep(wait_time)
        return wrapper
    return decorator

def measure_toil_time(category: str):
    """Decorator to measure time spent on toil"""
    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        def wrapper(*args, **kwargs) -> Any:
            start = time.time()
            try:
                result = func(*args, **kwargs)
                duration = time.time() - start
                logging.info(f"Toil [{category}]: {func.__name__} took {duration:.2f}s")
                return result
            except Exception as e:
                duration = time.time() - start
                logging.error(f"Toil [{category}] failed: {func.__name__} after {duration:.2f}s")
                raise
        return wrapper
    return decorator

class AutomatedOpsTask:
    """Base class for automated operations tasks"""
    
    @retry_with_backoff(max_retries=3, backoff_seconds=2)
    @measure_toil_time(category="certificate_renewal")
    def renew_certificates(self):
        """Automatically renew SSL certificates"""
        logging.info("Starting certificate renewal...")
        # Certificate renewal logic
        time.sleep(1)  # Simulate work
        logging.info("Certificates renewed successfully")
    
    @retry_with_backoff(max_retries=3)
    @measure_toil_time(category="cleanup")
    def cleanup_old_logs(self, retention_days: int = 30):
        """Automatically cleanup old log files"""
        logging.info(f"Cleaning up logs older than {retention_days} days...")
        # Cleanup logic
        time.sleep(0.5)
        logging.info("Log cleanup completed")
    
    @retry_with_backoff(max_retries=5, backoff_seconds=1)
    @measure_toil_time(category="scaling")
    def auto_scale_resources(self, target_cpu_percent: float = 70):
        """Automatically scale resources based on metrics"""
        logging.info(f"Checking if scaling needed (target: {target_cpu_percent}%)")
        # Auto-scaling logic
        time.sleep(0.3)
        logging.info("Scaling check completed")

# Usage
ops = AutomatedOpsTask()
ops.renew_certificates()
ops.cleanup_old_logs(retention_days=30)
ops.auto_scale_resources(target_cpu_percent=70)
```

### Toil Tracking

```python
# toil_tracker.py
from dataclasses import dataclass, field
from datetime import datetime
from typing import List
import json

@dataclass
class ToilEntry:
    task: str
    duration_minutes: float
    category: str
    automatable: bool
    timestamp: datetime = field(default_factory=datetime.now)

class ToilTracker:
    def __init__(self):
        self.entries: List[ToilEntry] = []
    
    def add_entry(self, task: str, duration_minutes: float, 
                  category: str, automatable: bool):
        entry = ToilEntry(
            task=task,
            duration_minutes=duration_minutes,
            category=category,
            automatable=automatable
        )
        self.entries.append(entry)
    
    def weekly_report(self) -> dict:
        """Generate weekly toil report"""
        total_toil = sum(e.duration_minutes for e in self.entries)
        automatable_toil = sum(e.duration_minutes for e in self.entries if e.automatable)
        
        by_category = {}
        for entry in self.entries:
            if entry.category not in by_category:
                by_category[entry.category] = 0
            by_category[entry.category] += entry.duration_minutes
        
        return {
            'total_toil_hours': total_toil / 60,
            'automatable_hours': automatable_toil / 60,
            'automation_opportunity_percent': (automatable_toil / total_toil * 100) if total_toil > 0 else 0,
            'breakdown_by_category': {k: v / 60 for k, v in by_category.items()},
            'top_toil_tasks': sorted(
                [(e.task, e.duration_minutes / 60) for e in self.entries],
                key=lambda x: x[1],
                reverse=True
            )[:5]
        }

# Track toil
tracker = ToilTracker()
tracker.add_entry("Manual deployment", 45, "deployment", automatable=True)
tracker.add_entry("Certificate renewal", 30, "security", automatable=True)
tracker.add_entry("Log investigation", 120, "incident_response", automatable=False)
tracker.add_entry("Database backup", 15, "maintenance", automatable=True)

report = tracker.weekly_report()
print(json.dumps(report, indent=2))
```

### On-Call and Incident Management

### On-Call Rotation

```python
# oncall_manager.py
from dataclasses import dataclass
from datetime import datetime, timedelta
from typing import List

@dataclass
class Engineer:
    name: str
    email: str
    phone: str
    timezone: str

@dataclass
class OnCallShift:
    engineer: Engineer
    start_time: datetime
    end_time: datetime
    is_primary: bool

class OnCallRotation:
    def __init__(self, engineers: List[Engineer], shift_duration_days: int = 7):
        self.engineers = engineers
        self.shift_duration_days = shift_duration_days
        self.shifts: List[OnCallShift] = []
    
    def generate_schedule(self, start_date: datetime, weeks: int):
        """Generate on-call schedule"""
        current_date = start_date
        engineer_index = 0
        
        for week in range(weeks):
            primary = self.engineers[engineer_index % len(self.engineers)]
            secondary = self.engineers[(engineer_index + 1) % len(self.engineers)]
            
            shift_end = current_date + timedelta(days=self.shift_duration_days)
            
            self.shifts.append(OnCallShift(
                engineer=primary,
                start_time=current_date,
                end_time=shift_end,
                is_primary=True
            ))
            
            self.shifts.append(OnCallShift(
                engineer=secondary,
                start_time=current_date,
                end_time=shift_end,
                is_primary=False
            ))
            
            current_date = shift_end
            engineer_index += 1
    
    def get_current_oncall(self, current_time: datetime = None) -> dict:
        """Get current on-call engineers"""
        if current_time is None:
            current_time = datetime.now()
        
        current_shifts = [
            s for s in self.shifts 
            if s.start_time <= current_time < s.end_time
        ]
        
        primary = next((s.engineer for s in current_shifts if s.is_primary), None)
        secondary = next((s.engineer for s in current_shifts if not s.is_primary), None)
        
        return {
            'primary': primary,
            'secondary': secondary,
            'shift_end': current_shifts[0].end_time if current_shifts else None
        }

# Setup rotation
engineers = [
    Engineer("Alice", "alice@example.com", "+1234567890", "America/New_York"),
    Engineer("Bob", "bob@example.com", "+1234567891", "America/Los_Angeles"),
    Engineer("Charlie", "charlie@example.com", "+1234567892", "Europe/London"),
    Engineer("Diana", "diana@example.com", "+1234567893", "Asia/Tokyo"),
]

rotation = OnCallRotation(engineers, shift_duration_days=7)
rotation.generate_schedule(datetime.now(), weeks=8)

oncall = rotation.get_current_oncall()
print(f"Primary: {oncall['primary'].name}")
print(f"Secondary: {oncall['secondary'].name}")
print(f"Shift ends: {oncall['shift_end']}")
```

### Incident Response

```python
# incident_manager.py
from dataclasses import dataclass, field
from datetime import datetime
from enum import Enum
from typing import List, Optional

class Severity(Enum):
    SEV1 = "Critical - Service Down"
    SEV2 = "Major - Significant Impact"
    SEV3 = "Minor - Limited Impact"
    SEV4 = "Low - Minimal Impact"

class IncidentStatus(Enum):
    INVESTIGATING = "investigating"
    IDENTIFIED = "identified"
    MONITORING = "monitoring"
    RESOLVED = "resolved"

@dataclass
class IncidentUpdate:
    timestamp: datetime
    status: IncidentStatus
    message: str
    author: str

@dataclass
class Incident:
    title: str
    severity: Severity
    started_at: datetime = field(default_factory=datetime.now)
    incident_commander: Optional[str] = None
    status: IncidentStatus = IncidentStatus.INVESTIGATING
    updates: List[IncidentUpdate] = field(default_factory=list)
    resolved_at: Optional[datetime] = None
    
    def add_update(self, message: str, author: str, new_status: Optional[IncidentStatus] = None):
        """Add incident update"""
        if new_status:
            self.status = new_status
        
        update = IncidentUpdate(
            timestamp=datetime.now(),
            status=self.status,
            message=message,
            author=author
        )
        self.updates.append(update)
        
        if new_status == IncidentStatus.RESOLVED and not self.resolved_at:
            self.resolved_at = datetime.now()
    
    def time_to_resolution(self) -> Optional[timedelta]:
        """Calculate time to resolution"""
        if self.resolved_at:
            return self.resolved_at - self.started_at
        return None
    
    def generate_postmortem_template(self) -> str:
        """Generate postmortem template"""
        ttrs = self.time_to_resolution()
        ttr_str = f"{ttrs.total_seconds() / 60:.1f} minutes" if ttrs else "Ongoing"
        
        return f"""# Incident Postmortem: {self.title}

**Date:** {self.started_at.strftime('%Y-%m-%d')}
**Severity:** {self.severity.value}
**Duration:** {ttr_str}
**Incident Commander:** {self.incident_commander or 'TBD'}

### Summary
[Brief description of the incident]

### Impact
- **Users Affected:** [number/percentage]
- **Services Affected:** [list]
- **Duration:** {ttr_str}

### Timeline
{self._format_timeline()}

### Root Cause
[Detailed explanation]

### Resolution
[How it was fixed]

### Action Items
- [ ] Immediate fix implemented
- [ ] Monitoring added
- [ ] Documentation updated
- [ ] Prevention measures identified

### Lessons Learned
### What Went Well
- 

### What Could Be Improved
- 

### Action Items for Prevention
- [ ] Item 1
- [ ] Item 2
"""
    
    def _format_timeline(self) -> str:
        """Format incident timeline"""
        lines = [f"- **{self.started_at.strftime('%H:%M')}** - Incident started"]
        for update in self.updates:
            lines.append(f"- **{update.timestamp.strftime('%H:%M')}** - [{update.status.value}] {update.message}")
        return '\n'.join(lines)

# Example usage
incident = Incident(
    title="API Latency Spike",
    severity=Severity.SEV2,
    incident_commander="Alice"
)

incident.add_update(
    "Database query performance degradation detected",
    "Bob",
    IncidentStatus.IDENTIFIED
)

incident.add_update(
    "Added missing index to users table",
    "Charlie",
    IncidentStatus.MONITORING
)

incident.add_update(
    "Latency returned to normal, monitoring for 30 minutes",
    "Alice",
    IncidentStatus.RESOLVED
)

print(incident.generate_postmortem_template())
```

### Key Takeaways

1. **SLIs/SLOs/SLAs** provide objective service quality measures
2. **Error budgets** balance reliability and innovation
3. **Toil reduction** through automation improves efficiency
4. **On-call rotations** ensure sustainable incident response
5. **Postmortems** enable learning from failures

### Next Steps

- Explore observability platforms
- Learn about chaos engineering
- Study capacity planning

---

## Observability, Monitoring and Logging

# Observability, Monitoring and Logging

### Overview

Observability is the ability to understand the internal state of a system from its external outputs. This lesson covers the three pillars of observability: metrics, logs, and traces, along with practical implementation strategies.

### The Three Pillars

### 1. Metrics

**Time-series numerical data points**

```python
# prometheus_metrics.py
from prometheus_client import Counter, Histogram, Gauge, Summary, start_http_server
import time
import random

# Counter: cumulative metric that only goes up
request_count = Counter(
    'http_requests_total',
    'Total HTTP requests',
    ['method', 'endpoint', 'status']
)

# Histogram: samples observations and counts them in configurable buckets
request_duration = Histogram(
    'http_request_duration_seconds',
    'HTTP request latency',
    ['method', 'endpoint'],
    buckets=(0.005, 0.01, 0.025, 0.05, 0.075, 0.1, 0.25, 0.5, 0.75, 1.0, 2.5, 5.0, 7.5, 10.0)
)

# Gauge: metric that can go up and down
active_users = Gauge(
    'active_users',
    'Number of active users'
)

database_connections = Gauge(
    'database_connections_active',
    'Active database connections',
    ['pool']
)

# Summary: similar to histogram but calculates quantiles
response_size = Summary(
    'http_response_size_bytes',
    'HTTP response size in bytes'
)

class MetricsExample:
    def __init__(self):
        self.user_count = 0
    
    def handle_request(self, method: str, endpoint: str):
        """Handle HTTP request with metrics"""
        start = time.time()
        
        try:
            # Simulate request processing
            processing_time = random.uniform(0.01, 0.5)
            time.sleep(processing_time)
            
            # Determine status
            status = random.choices([200, 404, 500], weights=[90, 8, 2])[0]
            
            # Record metrics
            request_count.labels(method=method, endpoint=endpoint, status=status).inc()
            request_duration.labels(method=method, endpoint=endpoint).observe(time.time() - start)
            
            # Response size
            response_size.observe(random.randint(100, 10000))
            
            return status
            
        except Exception as e:
            request_count.labels(method=method, endpoint=endpoint, status=500).inc()
            raise
    
    def user_login(self):
        """Simulate user login"""
        self.user_count += 1
        active_users.set(self.user_count)
    
    def user_logout(self):
        """Simulate user logout"""
        self.user_count -= 1
        active_users.set(self.user_count)

# Start metrics server
if __name__ == '__main__':
    start_http_server(8000)  # Metrics available at http://localhost:8000/metrics
    
    app = MetricsExample()
    
    while True:
        app.handle_request('GET', '/api/users')
        app.handle_request('POST', '/api/orders')
        time.sleep(0.1)
```

**PromQL Queries**

```promql
# Request rate (requests per second)
rate(http_requests_total[5m])

# Request rate by status
sum by (status) (rate(http_requests_total[5m]))

# Error rate percentage
sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])) * 100

# P95 latency
histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))

# P99 latency by endpoint
histogram_quantile(0.99, sum by (endpoint, le) (rate(http_request_duration_seconds_bucket[5m])))

# Average active users over 1 hour
avg_over_time(active_users[1h])

# Request per second threshold alert
rate(http_requests_total[1m]) > 1000
```

### 2. Logging

**Structured logging for searchable, parseable logs**

```python
# structured_logging.py
import logging
import json
from datetime import datetime
from typing import Any, Dict
import traceback

class JSONFormatter(logging.Formatter):
    """Custom JSON formatter for structured logging"""
    
    def format(self, record: logging.LogRecord) -> str:
        log_data: Dict[str, Any] = {
            'timestamp': datetime.utcnow().isoformat(),
            'level': record.levelname,
            'logger': record.name,
            'message': record.getMessage(),
            'module': record.module,
            'function': record.funcName,
            'line': record.lineno,
        }
        
        # Add extra fields
        if hasattr(record, 'user_id'):
            log_data['user_id'] = record.user_id
        if hasattr(record, 'request_id'):
            log_data['request_id'] = record.request_id
        if hasattr(record, 'duration_ms'):
            log_data['duration_ms'] = record.duration_ms
        
        # Add exception info
        if record.exc_info:
            log_data['exception'] = {
                'type': record.exc_info[0].__name__,
                'message': str(record.exc_info[1]),
                'traceback': traceback.format_exception(*record.exc_info)
            }
        
        return json.dumps(log_data)

# Configure structured logging
def setup_logging():
    logger = logging.getLogger()
    logger.setLevel(logging.INFO)
    
    handler = logging.StreamHandler()
    handler.setFormatter(JSONFormatter())
    logger.addHandler(handler)
    
    return logger

# Usage
logger = setup_logging()

# Simple log
logger.info("User logged in")

# Structured log with context
logger.info("Request processed", extra={
    'user_id': '12345',
    'request_id': 'abc-def-123',
    'duration_ms': 45.2,
    'endpoint': '/api/users',
    'method': 'GET'
})

# Error with exception
try:
    result = 1 / 0
except Exception as e:
    logger.error("Calculation failed", exc_info=True, extra={
        'user_id': '12345',
        'operation': 'divide'
    })
```

**ELK Stack Query Examples**

```json
// Elasticsearch query for errors in last hour
{
  "query": {
    "bool": {
      "must": [
        {
          "match": {
            "level": "ERROR"
          }
        },
        {
          "range": {
            "timestamp": {
              "gte": "now-1h"
            }
          }
        }
      ]
    }
  }
}

// Aggregation: error count by service
{
  "size": 0,
  "query": {
    "match": {
      "level": "ERROR"
    }
  },
  "aggs": {
    "services": {
      "terms": {
        "field": "service.keyword",
        "size": 10
      }
    }
  }
}

// Find slow requests (> 1 second)
{
  "query": {
    "range": {
      "duration_ms": {
        "gte": 1000
      }
    }
  },
  "sort": [
    {
      "duration_ms": {
        "order": "desc"
      }
    }
  ]
}
```

### 3. Distributed Tracing

**Track requests across microservices**

```python
# opentelemetry_tracing.py
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor, ConsoleSpanExporter
from opentelemetry.sdk.resources import Resource
from opentelemetry.semconv.resource import ResourceAttributes
import time
import random

# Setup tracing
resource = Resource(attributes={
    ResourceAttributes.SERVICE_NAME: "my-service",
    ResourceAttributes.SERVICE_VERSION: "1.0.0",
    ResourceAttributes.DEPLOYMENT_ENVIRONMENT: "production"
})

provider = TracerProvider(resource=resource)
processor = BatchSpanProcessor(ConsoleSpanExporter())
provider.add_span_processor(processor)
trace.set_tracer_provider(provider)

tracer = trace.get_tracer(__name__)

class DistributedService:
    @tracer.start_as_current_span("process_order")
    def process_order(self, order_id: str, user_id: str):
        """Process order with distributed tracing"""
        span = trace.get_current_span()
        
        # Add attributes to span
        span.set_attribute("order.id", order_id)
        span.set_attribute("user.id", user_id)
        span.set_attribute("order.total", 99.99)
        
        try:
            # Call sub-services
            self.validate_inventory(order_id)
            self.process_payment(order_id, user_id)
            self.create_shipment(order_id)
            
            span.set_attribute("order.status", "success")
            return True
            
        except Exception as e:
            span.set_status(trace.Status(trace.StatusCode.ERROR, str(e)))
            span.record_exception(e)
            raise
    
    @tracer.start_as_current_span("validate_inventory")
    def validate_inventory(self, order_id: str):
        """Validate inventory availability"""
        span = trace.get_current_span()
        span.set_attribute("inventory.check", "passed")
        
        # Simulate database query
        with tracer.start_as_current_span("database.query") as db_span:
            db_span.set_attribute("db.system", "postgresql")
            db_span.set_attribute("db.statement", "SELECT * FROM inventory WHERE order_id = $1")
            time.sleep(random.uniform(0.01, 0.05))
    
    @tracer.start_as_current_span("process_payment")
    def process_payment(self, order_id: str, user_id: str):
        """Process payment"""
        span = trace.get_current_span()
        
        # Simulate external API call
        with tracer.start_as_current_span("payment_gateway.charge") as api_span:
            api_span.set_attribute("http.method", "POST")
            api_span.set_attribute("http.url", "https://api.stripe.com/v1/charges")
            api_span.set_attribute("http.status_code", 200)
            time.sleep(random.uniform(0.1, 0.3))
            
        span.set_attribute("payment.status", "success")
        span.set_attribute("payment.transaction_id", "tx_123456")
    
    @tracer.start_as_current_span("create_shipment")
    def create_shipment(self, order_id: str):
        """Create shipment"""
        span = trace.get_current_span()
        span.set_attribute("shipment.carrier", "UPS")
        span.set_attribute("shipment.tracking_number", "1Z999AA10123456784")
        time.sleep(random.uniform(0.02, 0.08))

# Usage
service = DistributedService()
service.process_order(order_id="ORD-12345", user_id="USR-67890")
```

### Observability Platforms

### Datadog Implementation

```python
# datadog_monitoring.py
from datadog import initialize, api
from datadog import statsd
import time

# Initialize Datadog
options = {
    'api_key': 'your_api_key',
    'app_key': 'your_app_key'
}
initialize(**options)

class DatadogMonitoring:
    def __init__(self, service_name: str):
        self.service_name = service_name
        self.tags = [f'service:{service_name}']
    
    def track_request(self, endpoint: str, method: str, duration_ms: float, status: int):
        """Track HTTP request metrics"""
        tags = self.tags + [
            f'endpoint:{endpoint}',
            f'method:{method}',
            f'status:{status}'
        ]
        
        # Increment request counter
        statsd.increment('http.requests', tags=tags)
        
        # Record duration
        statsd.histogram('http.request.duration', duration_ms, tags=tags)
        
        # Track error rate
        if status >= 500:
            statsd.increment('http.errors', tags=tags)
    
    def track_database_query(self, query_type: str, duration_ms: float):
        """Track database query metrics"""
        tags = self.tags + [f'query_type:{query_type}']
        
        statsd.histogram('database.query.duration', duration_ms, tags=tags)
        statsd.increment('database.queries', tags=tags)
    
    def set_gauge(self, metric: str, value: float, tags: list = None):
        """Set a gauge metric"""
        all_tags = self.tags + (tags or [])
        statsd.gauge(metric, value, tags=all_tags)
    
    def create_event(self, title: str, text: str, alert_type: str = 'info'):
        """Create a Datadog event"""
        api.Event.create(
            title=title,
            text=text,
            tags=self.tags,
            alert_type=alert_type  # 'error', 'warning', 'info', 'success'
        )

# Usage
monitor = DatadogMonitoring('my-api')

# Track a request
start = time.time()
# ... process request ...
duration_ms = (time.time() - start) * 1000
monitor.track_request('/api/users', 'GET', duration_ms, 200)

# Track database query
start = time.time()
# ... execute query ...
query_duration = (time.time() - start) * 1000
monitor.track_database_query('SELECT', query_duration)

# Set custom gauge
monitor.set_gauge('cache.hit_rate', 0.85, tags=['cache:redis'])

# Create deployment event
monitor.create_event(
    title='Deployment Complete',
    text='Version 1.2.3 deployed successfully',
    alert_type='success'
)
```

### Grafana Dashboard as Code

```json
{
  "dashboard": {
    "title": "Application Metrics",
    "tags": ["application", "monitoring"],
    "timezone": "browser",
    "panels": [
      {
        "id": 1,
        "title": "Request Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "sum(rate(http_requests_total[5m])) by (status)",
            "legendFormat": "{{status}}",
            "refId": "A"
          }
        ],
        "gridPos": {
          "h": 8,
          "w": 12,
          "x": 0,
          "y": 0
        }
      },
      {
        "id": 2,
        "title": "Error Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "sum(rate(http_requests_total{status=~\"5..\"}[5m])) / sum(rate(http_requests_total[5m])) * 100",
            "legendFormat": "Error %",
            "refId": "A"
          }
        ],
        "gridPos": {
          "h": 8,
          "w": 12,
          "x": 12,
          "y": 0
        },
        "alert": {
          "conditions": [
            {
              "evaluator": {
                "params": [5],
                "type": "gt"
              },
              "operator": {
                "type": "and"
              },
              "query": {
                "params": ["A", "5m", "now"]
              },
              "reducer": {
                "params": [],
                "type": "avg"
              },
              "type": "query"
            }
          ],
          "executionErrorState": "alerting",
          "frequency": "60s",
          "handler": 1,
          "name": "High Error Rate",
          "noDataState": "no_data",
          "notifications": []
        }
      },
      {
        "id": 3,
        "title": "P95 Latency",
        "type": "graph",
        "targets": [
          {
            "expr": "histogram_quantile(0.95, sum by (endpoint, le) (rate(http_request_duration_seconds_bucket[5m])))",
            "legendFormat": "{{endpoint}}",
            "refId": "A"
          }
        ],
        "gridPos": {
          "h": 8,
          "w": 24,
          "x": 0,
          "y": 8
        }
      }
    ],
    "refresh": "10s",
    "schemaVersion": 27,
    "version": 0
  }
}
```

### Alerting

### Alert Rules

```yaml
# prometheus-alerts.yaml
groups:
  - name: application_alerts
    interval: 30s
    rules:
      # High error rate
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m])) by (service)
          / sum(rate(http_requests_total[5m])) by (service) > 0.05
        for: 5m
        labels:
          severity: critical
          team: backend
        annotations:
          summary: "High error rate on {{ $labels.service }}"
          description: "Error rate is {{ $value | humanizePercentage }} on {{ $labels.service }}"
      
      # High latency
      - alert: HighLatency
        expr: |
          histogram_quantile(0.95,
            sum by (service, le) (rate(http_request_duration_seconds_bucket[5m]))
          ) > 1
        for: 10m
        labels:
          severity: warning
          team: backend
        annotations:
          summary: "High latency on {{ $labels.service }}"
          description: "P95 latency is {{ $value }}s on {{ $labels.service }}"
      
      # Service down
      - alert: ServiceDown
        expr: up{job="my-service"} == 0
        for: 1m
        labels:
          severity: critical
          team: sre
        annotations:
          summary: "Service {{ $labels.instance }} is down"
          description: "{{ $labels.instance }} has been down for more than 1 minute"
      
      # High memory usage
      - alert: HighMemoryUsage
        expr: |
          (node_memory_MemTotal_bytes - node_memory_MemAvailable_bytes)
          / node_memory_MemTotal_bytes > 0.9
        for: 5m
        labels:
          severity: warning
          team: platform
        annotations:
          summary: "High memory usage on {{ $labels.instance }}"
          description: "Memory usage is {{ $value | humanizePercentage }}"
      
      # Disk space low
      - alert: DiskSpaceLow
        expr: |
          (node_filesystem_avail_bytes{mountpoint="/"}
          / node_filesystem_size_bytes{mountpoint="/"}) < 0.1
        for: 5m
        labels:
          severity: warning
          team: platform
        annotations:
          summary: "Low disk space on {{ $labels.instance }}"
          description: "Only {{ $value | humanizePercentage }} disk space remaining"
```

### Alert Manager Configuration

```yaml
# alertmanager.yaml
global:
  resolve_timeout: 5m
  slack_api_url: 'https://hooks.slack.com/services/YOUR/WEBHOOK/URL'

route:
  receiver: 'default'
  group_by: ['alertname', 'cluster', 'service']
  group_wait: 10s
  group_interval: 10s
  repeat_interval: 12h
  
  routes:
    # Critical alerts to PagerDuty
    - match:
        severity: critical
      receiver: pagerduty
      continue: true
    
    # Backend team alerts
    - match:
        team: backend
      receiver: backend-team
    
    # Platform team alerts
    - match:
        team: platform
      receiver: platform-team

receivers:
  - name: 'default'
    slack_configs:
      - channel: '#alerts'
        title: 'Alert: {{ .GroupLabels.alertname }}'
        text: '{{ range .Alerts }}{{ .Annotations.description }}{{ end }}'
  
  - name: 'pagerduty'
    pagerduty_configs:
      - service_key: 'YOUR_PAGERDUTY_KEY'
        description: '{{ .GroupLabels.alertname }}'
  
  - name: 'backend-team'
    slack_configs:
      - channel: '#backend-alerts'
        title: '{{ .GroupLabels.alertname }}'
        text: '{{ range .Alerts }}{{ .Annotations.summary }}{{ end }}'
  
  - name: 'platform-team'
    slack_configs:
      - channel: '#platform-alerts'
        title: '{{ .GroupLabels.alertname }}'
        text: '{{ range .Alerts }}{{ .Annotations.summary }}{{ end }}'

inhibit_rules:
  # Inhibit warning if critical is firing
  - source_match:
      severity: 'critical'
    target_match:
      severity: 'warning'
    equal: ['alertname', 'cluster', 'service']
```

### Key Takeaways

1. **Three pillars**: Metrics, logs, and traces provide complete observability
2. **Structured logging** enables better searchability and analysis
3. **Distributed tracing** tracks requests across microservices
4. **Alerting** should be actionable and routed appropriately
5. **Dashboards** visualize system health and performance

### Next Steps

- Explore chaos engineering
- Learn about FinOps and cost optimization
- Study incident management best practices

---

## FinOps and Cloud Cost Optimization

# FinOps and Cloud Cost Optimization

### Overview

FinOps (Financial Operations) is the practice of bringing financial accountability to cloud spending. This lesson covers cost optimization strategies, tools, and best practices for managing cloud costs effectively.

### FinOps Principles

### The Three Phases

1. **Inform**: Understand and allocate cloud costs
2. **Optimize**: Identify and implement cost savings
3. **Operate**: Continuously manage and improve

### Cost Allocation and Tagging

**Tagging Strategy**

```python
# tagging_strategy.py
from dataclasses import dataclass
from typing import Dict, List
from decimal import Decimal

@dataclass
class ResourceTags:
    """Standard tagging schema"""
    environment: str  # production, staging, development
    cost_center: str  # department or team
    project: str      # project name
    owner: str        # responsible person/team
    application: str  # application name
    managed_by: str   # terraform, cloudformation, manual
    
    def to_dict(self) -> Dict[str, str]:
        return {
            'Environment': self.environment,
            'CostCenter': self.cost_center,
            'Project': self.project,
            'Owner': self.owner,
            'Application': self.application,
            'ManagedBy': self.managed_by
        }

# AWS Tagging with boto3
import boto3

def tag_resource(resource_arn: str, tags: ResourceTags):
    """Apply tags to AWS resource"""
    client = boto3.client('resourcegroupstaggingapi')
    
    client.tag_resources(
        ResourceARNList=[resource_arn],
        Tags=tags.to_dict()
    )

def enforce_tagging_policy():
    """Find and report untagged resources"""
    client = boto3.client('resourcegroupstaggingapi')
    
    # Required tags
    required_tags = ['Environment', 'CostCenter', 'Owner']
    
    # Get all resources
    paginator = client.get_paginator('get_resources')
    
    untagged_resources = []
    
    for page in paginator.paginate():
        for resource in page['ResourceTagMappingList']:
            tags = {tag['Key'] for tag in resource['Tags']}
            missing_tags = set(required_tags) - tags
            
            if missing_tags:
                untagged_resources.append({
                    'arn': resource['ResourceARN'],
                    'missing_tags': list(missing_tags)
                })
    
    return untagged_resources

# Usage
tags = ResourceTags(
    environment='production',
    cost_center='engineering',
    project='user-api',
    owner='backend-team',
    application='api-server',
    managed_by='terraform'
)

# Find untagged resources
untagged = enforce_tagging_policy()
for resource in untagged:
    print(f"Resource: {resource['arn']}")
    print(f"Missing tags: {', '.join(resource['missing_tags'])}\n")
```

### Cost Analysis

### AWS Cost Explorer API

```python
# aws_cost_analysis.py
import boto3
from datetime import datetime, timedelta
from decimal import Decimal
from typing import Dict, List

class AWSCostAnalyzer:
    def __init__(self):
        self.ce_client = boto3.client('ce')
    
    def get_monthly_costs(self, months: int = 12) -> List[Dict]:
        """Get monthly costs for the past N months"""
        end = datetime.now().replace(day=1)
        start = end - timedelta(days=30 * months)
        
        response = self.ce_client.get_cost_and_usage(
            TimePeriod={
                'Start': start.strftime('%Y-%m-%d'),
                'End': end.strftime('%Y-%m-%d')
            },
            Granularity='MONTHLY',
            Metrics=['UnblendedCost'],
            GroupBy=[
                {'Type': 'DIMENSION', 'Key': 'SERVICE'}
            ]
        )
        
        return response['ResultsByTime']
    
    def get_cost_by_tag(self, tag_key: str, start_date: str, end_date: str) -> Dict:
        """Get costs grouped by tag"""
        response = self.ce_client.get_cost_and_usage(
            TimePeriod={
                'Start': start_date,
                'End': end_date
            },
            Granularity='MONTHLY',
            Metrics=['UnblendedCost'],
            GroupBy=[
                {'Type': 'TAG', 'Key': tag_key}
            ]
        )
        
        costs_by_tag = {}
        for result in response['ResultsByTime']:
            for group in result['Groups']:
                tag_value = group['Keys'][0].split('$')[1]
                cost = Decimal(group['Metrics']['UnblendedCost']['Amount'])
                
                if tag_value not in costs_by_tag:
                    costs_by_tag[tag_value] = Decimal('0')
                costs_by_tag[tag_value] += cost
        
        return costs_by_tag
    
    def get_cost_forecast(self, months: int = 3) -> Dict:
        """Get cost forecast"""
        start = datetime.now().replace(day=1)
        end = start + timedelta(days=30 * months)
        
        response = self.ce_client.get_cost_forecast(
            TimePeriod={
                'Start': start.strftime('%Y-%m-%d'),
                'End': end.strftime('%Y-%m-%d')
            },
            Metric='UNBLENDED_COST',
            Granularity='MONTHLY'
        )
        
        return response
    
    def get_savings_plan_recommendations(self) -> List[Dict]:
        """Get Savings Plan purchase recommendations"""
        response = self.ce_client.get_savings_plans_purchase_recommendation(
            SavingsPlansType='COMPUTE_SP',
            TermInYears='ONE_YEAR',
            PaymentOption='NO_UPFRONT',
            LookbackPeriodInDays='SIXTY_DAYS'
        )
        
        return response.get('SavingsPlansPurchaseRecommendation', {})
    
    def get_rightsizing_recommendations(self) -> List[Dict]:
        """Get EC2 rightsizing recommendations"""
        response = self.ce_client.get_rightsizing_recommendation(
            Service='AmazonEC2',
            Configuration={
                'RecommendationTarget': 'SAME_INSTANCE_FAMILY',
                'BenefitsConsidered': True
            }
        )
        
        return response.get('RightsizingRecommendations', [])

# Usage
analyzer = AWSCostAnalyzer()

# Get monthly costs
monthly_costs = analyzer.get_monthly_costs(6)
for month in monthly_costs:
    print(f"Period: {month['TimePeriod']['Start']}")
    total = sum(Decimal(g['Metrics']['UnblendedCost']['Amount']) 
                for g in month['Groups'])
    print(f"Total: ${total:.2f}\n")

# Get costs by environment
env_costs = analyzer.get_cost_by_tag(
    'Environment',
    '2024-01-01',
    '2024-12-31'
)
for env, cost in env_costs.items():
    print(f"{env}: ${cost:.2f}")
```

### Optimization Strategies

### 1. Right-Sizing

```python
# rightsizing.py
import boto3
from typing import List, Dict
from decimal import Decimal

class EC2RightSizing:
    def __init__(self):
        self.ec2 = boto3.client('ec2')
        self.cloudwatch = boto3.client('cloudwatch')
    
    def analyze_instance_utilization(self, instance_id: str, days: int = 14) -> Dict:
        """Analyze EC2 instance utilization"""
        from datetime import datetime, timedelta
        
        end_time = datetime.now()
        start_time = end_time - timedelta(days=days)
        
        # Get CPU utilization
        cpu_response = self.cloudwatch.get_metric_statistics(
            Namespace='AWS/EC2',
            MetricName='CPUUtilization',
            Dimensions=[{'Name': 'InstanceId', 'Value': instance_id}],
            StartTime=start_time,
            EndTime=end_time,
            Period=3600,  # 1 hour
            Statistics=['Average', 'Maximum']
        )
        
        # Get network utilization
        network_response = self.cloudwatch.get_metric_statistics(
            Namespace='AWS/EC2',
            MetricName='NetworkIn',
            Dimensions=[{'Name': 'InstanceId', 'Value': instance_id}],
            StartTime=start_time,
            EndTime=end_time,
            Period=3600,
            Statistics=['Average']
        )
        
        # Calculate averages
        cpu_datapoints = cpu_response['Datapoints']
        avg_cpu = sum(d['Average'] for d in cpu_datapoints) / len(cpu_datapoints) if cpu_datapoints else 0
        max_cpu = max(d['Maximum'] for d in cpu_datapoints) if cpu_datapoints else 0
        
        # Get instance details
        instance = self.ec2.describe_instances(
            InstanceIds=[instance_id]
        )['Reservations'][0]['Instances'][0]
        
        instance_type = instance['InstanceType']
        
        # Right-sizing recommendation
        recommendation = self._get_recommendation(avg_cpu, max_cpu, instance_type)
        
        return {
            'instance_id': instance_id,
            'instance_type': instance_type,
            'avg_cpu': avg_cpu,
            'max_cpu': max_cpu,
            'recommendation': recommendation
        }
    
    def _get_recommendation(self, avg_cpu: float, max_cpu: float, 
                           current_type: str) -> Dict:
        """Generate right-sizing recommendation"""
        if avg_cpu < 10 and max_cpu < 30:
            return {
                'action': 'downsize',
                'reason': 'Very low utilization',
                'suggested_action': 'Consider smaller instance or shutdown'
            }
        elif avg_cpu < 20 and max_cpu < 50:
            return {
                'action': 'downsize',
                'reason': 'Low utilization',
                'suggested_action': 'Downsize to smaller instance type'
            }
        elif avg_cpu > 70 or max_cpu > 90:
            return {
                'action': 'upsize',
                'reason': 'High utilization',
                'suggested_action': 'Consider larger instance type'
            }
        else:
            return {
                'action': 'maintain',
                'reason': 'Optimal utilization',
                'suggested_action': 'No changes needed'
            }

# Usage
rightsizing = EC2RightSizing()
analysis = rightsizing.analyze_instance_utilization('i-1234567890abcdef0')
print(f"Instance: {analysis['instance_type']}")
print(f"Average CPU: {analysis['avg_cpu']:.2f}%")
print(f"Recommendation: {analysis['recommendation']['action']}")
print(f"Reason: {analysis['recommendation']['reason']}")
```

### 2. Reserved Instances and Savings Plans

```python
# ri_recommendations.py
import boto3
from decimal import Decimal
from typing import Dict, List

class ReservedInstanceAnalyzer:
    def __init__(self):
        self.ce_client = boto3.client('ce')
    
    def get_ri_utilization(self) -> Dict:
        """Get Reserved Instance utilization"""
        from datetime import datetime, timedelta
        
        start = (datetime.now() - timedelta(days=30)).strftime('%Y-%m-%d')
        end = datetime.now().strftime('%Y-%m-%d')
        
        response = self.ce_client.get_reservation_utilization(
            TimePeriod={'Start': start, 'End': end},
            Granularity='MONTHLY'
        )
        
        return response['UtilizationsByTime']
    
    def get_ri_coverage(self) -> Dict:
        """Get Reserved Instance coverage"""
        from datetime import datetime, timedelta
        
        start = (datetime.now() - timedelta(days=30)).strftime('%Y-%m-%d')
        end = datetime.now().strftime('%Y-%m-%d')
        
        response = self.ce_client.get_reservation_coverage(
            TimePeriod={'Start': start, 'End': end},
            Granularity='MONTHLY'
        )
        
        return response['CoveragesByTime']
    
    def calculate_potential_savings(self, on_demand_cost: Decimal, 
                                   ri_term: str = '1yr') -> Dict:
        """Calculate potential savings with Reserved Instances"""
        # Typical RI discounts
        discounts = {
            '1yr_no_upfront': 0.30,  # 30% discount
            '1yr_partial': 0.35,     # 35% discount
            '1yr_all_upfront': 0.40, # 40% discount
            '3yr_no_upfront': 0.45,  # 45% discount
            '3yr_partial': 0.50,     # 50% discount
            '3yr_all_upfront': 0.55  # 55% discount
        }
        
        results = {}
        for option, discount in discounts.items():
            if ri_term in option:
                ri_cost = on_demand_cost * (1 - Decimal(str(discount)))
                savings = on_demand_cost - ri_cost
                
                results[option] = {
                    'monthly_on_demand': on_demand_cost,
                    'monthly_ri_cost': ri_cost,
                    'monthly_savings': savings,
                    'annual_savings': savings * 12,
                    'discount_percentage': discount * 100
                }
        
        return results

# Usage
ri_analyzer = ReservedInstanceAnalyzer()

# Get utilization
utilization = ri_analyzer.get_ri_utilization()
for period in utilization:
    total = period['Total']
    util_pct = Decimal(total['UtilizationPercentage'])
    print(f"RI Utilization: {util_pct:.2f}%")

# Calculate savings
monthly_cost = Decimal('5000.00')
savings = ri_analyzer.calculate_potential_savings(monthly_cost, '1yr')

for option, details in savings.items():
    print(f"\n{option}:")
    print(f"  Monthly savings: ${details['monthly_savings']:.2f}")
    print(f"  Annual savings: ${details['annual_savings']:.2f}")
    print(f"  Discount: {details['discount_percentage']:.0f}%")
```

### 3. Spot Instances

```python
# spot_instances.py
import boto3
from typing import List, Dict
from decimal import Decimal

class SpotInstanceManager:
    def __init__(self):
        self.ec2 = boto3.client('ec2')
    
    def get_spot_price_history(self, instance_types: List[str], 
                               availability_zone: str) -> Dict:
        """Get spot price history for comparison"""
        response = self.ec2.describe_spot_price_history(
            InstanceTypes=instance_types,
            AvailabilityZone=availability_zone,
            ProductDescriptions=['Linux/UNIX'],
            MaxResults=100
        )
        
        prices = {}
        for price in response['SpotPriceHistory']:
            instance_type = price['InstanceType']
            spot_price = Decimal(price['SpotPrice'])
            
            if instance_type not in prices:
                prices[instance_type] = []
            prices[instance_type].append(spot_price)
        
        # Calculate statistics
        for instance_type, price_list in prices.items():
            prices[instance_type] = {
                'current': price_list[0],
                'average': sum(price_list) / len(price_list),
                'min': min(price_list),
                'max': max(price_list)
            }
        
        return prices
    
    def calculate_spot_savings(self, instance_type: str, 
                              on_demand_price: Decimal,
                              spot_price: Decimal,
                              hours_per_month: int = 730) -> Dict:
        """Calculate savings using spot instances"""
        monthly_on_demand = on_demand_price * hours_per_month
        monthly_spot = spot_price * hours_per_month
        savings = monthly_on_demand - monthly_spot
        savings_percentage = (savings / monthly_on_demand) * 100
        
        return {
            'instance_type': instance_type,
            'monthly_on_demand_cost': monthly_on_demand,
            'monthly_spot_cost': monthly_spot,
            'monthly_savings': savings,
            'savings_percentage': savings_percentage,
            'annual_savings': savings * 12
        }

# Usage
spot_manager = SpotInstanceManager()

# Get spot prices
prices = spot_manager.get_spot_price_history(
    ['t3.medium', 't3.large', 'm5.large'],
    'us-east-1a'
)

for instance_type, price_info in prices.items():
    print(f"\n{instance_type}:")
    print(f"  Current spot: ${price_info['current']:.4f}/hr")
    print(f"  Average: ${price_info['average']:.4f}/hr")
    print(f"  Range: ${price_info['min']:.4f} - ${price_info['max']:.4f}")

# Calculate savings
savings = spot_manager.calculate_spot_savings(
    't3.large',
    Decimal('0.0832'),  # On-demand price
    Decimal('0.0250')   # Spot price
)
print(f"\nSpot Instance Savings:")
print(f"Monthly: ${savings['monthly_savings']:.2f} ({savings['savings_percentage']:.1f}%)")
print(f"Annual: ${savings['annual_savings']:.2f}")
```

### Cost Optimization Automation

### Automated Cleanup

```python
# cost_cleanup.py
import boto3
from datetime import datetime, timedelta
from typing import List

class CostCleanupAutomation:
    def __init__(self):
        self.ec2 = boto3.client('ec2')
        self.s3 = boto3.client('s3')
        self.rds = boto3.client('rds')
    
    def cleanup_unused_volumes(self, dry_run: bool = True) -> List[str]:
        """Delete unattached EBS volumes older than 30 days"""
        volumes = self.ec2.describe_volumes(
            Filters=[{'Name': 'status', 'Values': ['available']}]
        )['Volumes']
        
        deleted = []
        cutoff_date = datetime.now() - timedelta(days=30)
        
        for volume in volumes:
            create_time = volume['CreateTime'].replace(tzinfo=None)
            
            if create_time < cutoff_date:
                volume_id = volume['VolumeId']
                
                if not dry_run:
                    self.ec2.delete_volume(VolumeId=volume_id)
                
                deleted.append(volume_id)
                print(f"{'Would delete' if dry_run else 'Deleted'} volume: {volume_id}")
        
        return deleted
    
    def cleanup_old_snapshots(self, retention_days: int = 90, 
                             dry_run: bool = True) -> List[str]:
        """Delete snapshots older than retention period"""
        snapshots = self.ec2.describe_snapshots(OwnerIds=['self'])['Snapshots']
        
        deleted = []
        cutoff_date = datetime.now() - timedelta(days=retention_days)
        
        for snapshot in snapshots:
            start_time = snapshot['StartTime'].replace(tzinfo=None)
            
            if start_time < cutoff_date:
                snapshot_id = snapshot['SnapshotId']
                
                # Check if snapshot is protected by tag
                tags = {tag['Key']: tag['Value'] for tag in snapshot.get('Tags', [])}
                if tags.get('Retain') == 'true':
                    continue
                
                if not dry_run:
                    self.ec2.delete_snapshot(SnapshotId=snapshot_id)
                
                deleted.append(snapshot_id)
                print(f"{'Would delete' if dry_run else 'Deleted'} snapshot: {snapshot_id}")
        
        return deleted
    
    def stop_idle_instances(self, cpu_threshold: float = 5.0, 
                           dry_run: bool = True) -> List[str]:
        """Stop EC2 instances with low CPU utilization"""
        cloudwatch = boto3.client('cloudwatch')
        instances = self.ec2.describe_instances(
            Filters=[{'Name': 'instance-state-name', 'Values': ['running']}]
        )
        
        stopped = []
        
        for reservation in instances['Reservations']:
            for instance in reservation['Instances']:
                instance_id = instance['InstanceId']
                
                # Check CPU utilization
                response = cloudwatch.get_metric_statistics(
                    Namespace='AWS/EC2',
                    MetricName='CPUUtilization',
                    Dimensions=[{'Name': 'InstanceId', 'Value': instance_id}],
                    StartTime=datetime.now() - timedelta(days=7),
                    EndTime=datetime.now(),
                    Period=86400,  # 1 day
                    Statistics=['Average']
                )
                
                if response['Datapoints']:
                    avg_cpu = sum(d['Average'] for d in response['Datapoints']) / len(response['Datapoints'])
                    
                if avg_cpu < cpu_threshold:
                        # Check if protected
                        tags = {tag['Key']: tag['Value'] for tag in instance.get('Tags', [])}
                        if tags.get('AutoStop') == 'false':
                            continue
                        
                        if not dry_run:
                            self.ec2.stop_instances(InstanceIds=[instance_id])
                        
                        stopped.append(instance_id)
                        print(f"{'Would stop' if dry_run else 'Stopped'} instance: {instance_id} (avg CPU: {avg_cpu:.1f}%)")
        
        return stopped

# Usage
cleanup = CostCleanupAutomation()

# Dry run first
print("=== Dry run ===")
cleanup.cleanup_unused_volumes(dry_run=True)
cleanup.cleanup_old_snapshots(retention_days=90, dry_run=True)
cleanup.stop_idle_instances(cpu_threshold=5.0, dry_run=True)

# Actual cleanup (uncomment to execute)
# cleanup.cleanup_unused_volumes(dry_run=False)
```

### Budget and Alerts

```python
# budget_alerts.py
import boto3
from decimal import Decimal

class BudgetManager:
    def __init__(self):
        self.budgets = boto3.client('budgets')
        self.account_id = boto3.client('sts').get_caller_identity()['Account']
    
    def create_monthly_budget(self, budget_name: str, limit_amount: Decimal,
                             email: str):
        """Create monthly cost budget with alerts"""
        self.budgets.create_budget(
            AccountId=self.account_id,
            Budget={
                'BudgetName': budget_name,
                'BudgetLimit': {
                    'Amount': str(limit_amount),
                    'Unit': 'USD'
                },
                'TimeUnit': 'MONTHLY',
                'BudgetType': 'COST',
                'CostFilters': {},
                'CostTypes': {
                    'IncludeTax': True,
                    'IncludeSubscription': True,
                    'UseBlended': False,
                    'IncludeRefund': False,
                    'IncludeCredit': False,
                    'IncludeUpfront': True,
                    'IncludeRecurring': True,
                    'IncludeOtherSubscription': True,
                    'IncludeSupport': True,
                    'IncludeDiscount': True,
                    'UseAmortized': False
                }
            },
            NotificationsWithSubscribers=[
                {
                    'Notification': {
                        'NotificationType': 'ACTUAL',
                        'ComparisonOperator': 'GREATER_THAN',
                        'Threshold': 80,
                        'ThresholdType': 'PERCENTAGE'
                    },
                    'Subscribers': [
                        {
                            'SubscriptionType': 'EMAIL',
                            'Address': email
                        }
                    ]
                },
                {
                    'Notification': {
                        'NotificationType': 'FORECASTED',
                        'ComparisonOperator': 'GREATER_THAN',
                        'Threshold': 100,
                        'ThresholdType': 'PERCENTAGE'
                    },
                    'Subscribers': [
                        {
                            'SubscriptionType': 'EMAIL',
                            'Address': email
                        }
                    ]
                }
            ]
        )

# Usage
budget_mgr = BudgetManager()
budget_mgr.create_monthly_budget(
    'engineering-monthly',
    Decimal('10000.00'),
    'team@example.com'
)
```

### Key Takeaways

1. **Tagging** is essential for cost allocation and accountability
2. **Right-sizing** can reduce costs by 30-50%
3. **Reserved Instances** and **Savings Plans** provide significant discounts
4. **Spot Instances** offer up to 90% savings for fault-tolerant workloads
5. **Automation** ensures continuous cost optimization

### Next Steps

- Explore cloud-native development patterns
- Learn about microservices cost optimization
- Study multi-cloud cost management

---

## Cloud-Native Development Patterns

# Cloud-Native Development Patterns

### Overview

Cloud-native development is an approach to building and running applications that exploits cloud computing advantages. This lesson covers the fundamental patterns, principles, and practices of cloud-native architecture.

### The Twelve-Factor App

### I. Codebase

**One codebase tracked in revision control, many deploys**

```bash
# Git repository structure
my-app/
├── .git/
├── src/
├── tests/
├── Dockerfile
├── docker-compose.yml
├── kubernetes/
│   ├── dev/
│   ├── staging/
│   └── production/
└── README.md

# Multiple environments from single codebase
git checkout main        # Production
git checkout staging     # Staging
git checkout develop     # Development
```

### II. Dependencies

**Explicitly declare and isolate dependencies**

```python
# requirements.txt
flask==2.3.0
psycopg2-binary==2.9.6
redis==4.5.5
celery==5.2.7
gunicorn==20.1.0

# Pipfile for pipenv
[packages]
flask = "~=2.3"
psycopg2-binary = "~=2.9"
redis = "~=4.5"
celery = "~=5.2"

[dev-packages]
pytest = "*"
black = "*"
flake8 = "*"
```

```javascript
// package.json
{
  "name": "my-app",
  "version": "1.0.0",
  "dependencies": {
    "express": "^4.18.2",
    "pg": "^8.11.0",
    "redis": "^4.6.7",
    "dotenv": "^16.0.3"
  },
  "devDependencies": {
    "jest": "^29.5.0",
    "eslint": "^8.42.0",
    "nodemon": "^2.0.22"
  }
}
```

### III. Config

**Store config in the environment**

```python
# config.py
import os
from typing import Optional

class Config:
    """Base configuration"""
    # Database
    DATABASE_URL: str = os.getenv('DATABASE_URL', 'postgresql://localhost/myapp')
    
    # Redis
    REDIS_URL: str = os.getenv('REDIS_URL', 'redis://localhost:6379/0')
    
    # Application
    SECRET_KEY: str = os.getenv('SECRET_KEY', 'dev-secret-key')
    DEBUG: bool = os.getenv('DEBUG', 'False').lower() == 'true'
    
    # External Services
    API_BASE_URL: str = os.getenv('API_BASE_URL', 'https://api.example.com')
    API_KEY: str = os.getenv('API_KEY', '')
    
    # Logging
    LOG_LEVEL: str = os.getenv('LOG_LEVEL', 'INFO')
    
    @classmethod
    def validate(cls):
        """Validate required configuration"""
        required = ['DATABASE_URL', 'SECRET_KEY', 'API_KEY']
        missing = [key for key in required if not getattr(cls, key)]
        
        if missing:
            raise ValueError(f"Missing required config: {', '.join(missing)}")

class DevelopmentConfig(Config):
    DEBUG = True

class ProductionConfig(Config):
    DEBUG = False

# Select config based on environment
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'default': DevelopmentConfig
}

def get_config(env: Optional[str] = None) -> Config:
    env = env or os.getenv('ENVIRONMENT', 'development')
    return config.get(env, config['default'])
```

```yaml
# Kubernetes ConfigMap
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  DATABASE_URL: "postgresql://postgres:5432/myapp"
  REDIS_URL: "redis://redis:6379/0"
  LOG_LEVEL: "INFO"
  API_BASE_URL: "https://api.example.com"
---
# Kubernetes Secret
apiVersion: v1
kind: Secret
metadata:
  name: app-secrets
type: Opaque
stringData:
  SECRET_KEY: "production-secret-key"
  API_KEY: "your-api-key"
```

### IV. Backing Services

**Treat backing services as attached resources**

```python
# database.py
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

class DatabaseConnection:
    def __init__(self):
        self.engine = None
        self.session_factory = None
    
    def connect(self, database_url: str = None):
        """Connect to database using URL from config"""
        url = database_url or os.getenv('DATABASE_URL')
        self.engine = create_engine(url)
        self.session_factory = sessionmaker(bind=self.engine)
    
    def get_session(self):
        """Get database session"""
        return self.session_factory()

# cache.py
import redis
import os

class CacheConnection:
    def __init__(self):
        self.client = None
    
    def connect(self, redis_url: str = None):
        """Connect to Redis using URL from config"""
        url = redis_url or os.getenv('REDIS_URL')
        self.client = redis.from_url(url)
    
    def get(self, key: str):
        return self.client.get(key)
    
    def set(self, key: str, value: str, ttl: int = 3600):
        self.client.setex(key, ttl, value)

# Easy to swap implementations
db = DatabaseConnection()
db.connect()  # Uses DATABASE_URL from environment

cache = CacheConnection()
cache.connect()  # Uses REDIS_URL from environment
```

### V. Build, Release, Run

**Strictly separate build and run stages**

```dockerfile
# Multi-stage Dockerfile
# Build stage
FROM node:18-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Release stage
FROM node:18-alpine AS release
WORKDIR /app

COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY package*.json ./

# Run stage
FROM node:18-alpine
WORKDIR /app

COPY --from=release /app ./

USER node
EXPOSE 3000

CMD ["node", "dist/server.js"]
```

```yaml
# CI/CD Pipeline
name: Build and Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      # Build
      - name: Build Docker image
        run: |
          docker build -t myapp:${{ github.sha }} .
          docker tag myapp:${{ github.sha }} myapp:latest
      
      # Push to registry
      - name: Push to ECR
        run: |
          aws ecr get-login-password | docker login --username AWS --password-stdin $ECR_REGISTRY
          docker push myapp:${{ github.sha }}
  
  release:
    needs: build
    runs-on: ubuntu-latest
    steps:
      # Create release with config
      - name: Create release manifest
        run: |
          cat > release.yaml <<EOF
          image: myapp:${{ github.sha }}
          config:
            DATABASE_URL: \${{ secrets.DATABASE_URL }}
            SECRET_KEY: \${{ secrets.SECRET_KEY }}
          EOF
  
  deploy:
    needs: release
    runs-on: ubuntu-latest
    steps:
      # Deploy to Kubernetes
      - name: Deploy
        run: |
          kubectl set image deployment/myapp myapp=myapp:${{ github.sha }}
          kubectl rollout status deployment/myapp
```

### VI. Processes

**Execute the app as one or more stateless processes**

```python
# stateless_service.py
from flask import Flask, request, jsonify
from redis import Redis
import os

app = Flask(__name__)
redis = Redis.from_url(os.getenv('REDIS_URL'))

@app.route('/api/counter', methods=['POST'])
def increment_counter():
    """Stateless - state stored in Redis"""
    user_id = request.json.get('user_id')
    
    # Don't store in process memory - use backing service
    counter = redis.incr(f'user:{user_id}:counter')
    
    return jsonify({'counter': counter})

@app.route('/api/session', methods=['POST'])
def create_session():
    """Stateless - session in Redis, not memory"""
    session_id = request.json.get('session_id')
    session_data = request.json.get('data')
    
    # Store session in Redis with TTL
    redis.setex(
        f'session:{session_id}',
        3600,  # 1 hour TTL
        json.dumps(session_data)
    )
    
    return jsonify({'status': 'created'})

if __name__ == '__main__':
    # Processes are stateless and disposable
    app.run()
```

### VII. Port Binding

**Export services via port binding**

```python
# server.py
from flask import Flask
import os

app = Flask(__name__)

@app.route('/health')
def health():
    return {'status': 'healthy'}

@app.route('/')
def index():
    return {'message': 'Hello from cloud-native app'}

if __name__ == '__main__':
    # Self-contained, export HTTP via port binding
    port = int(os.getenv('PORT', 8000))
    app.run(host='0.0.0.0', port=port)
```

```yaml
# Kubernetes Service
apiVersion: v1
kind: Service
metadata:
  name: myapp
spec:
  selector:
    app: myapp
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8000  # App binds to port 8000
  type: LoadBalancer
```

### VIII. Concurrency

**Scale out via the process model**

```yaml
# docker-compose.yml
version: '3.8'

services:
  web:
    image: myapp:latest
    deploy:
      replicas: 3  # Scale web processes
    environment:
      - PROCESS_TYPE=web
    ports:
      - "8000-8002:8000"
  
  worker:
    image: myapp:latest
    deploy:
      replicas: 5  # Scale worker processes
    environment:
      - PROCESS_TYPE=worker
      - WORKER_CONCURRENCY=4
  
  scheduler:
    image: myapp:latest
    deploy:
      replicas: 1  # Single scheduler
    environment:
      - PROCESS_TYPE=scheduler
```

```python
# Procfile approach
# web: gunicorn app:app --workers 4 --worker-class gevent
# worker: celery -A tasks worker --concurrency=10
# scheduler: celery -A tasks beat

import os
import sys

process_type = os.getenv('PROCESS_TYPE', 'web')

if process_type == 'web':
    # Run web server
    from gunicorn.app.base import BaseApplication
    from app import app
    
    class StandaloneApplication(BaseApplication):
        def load_config(self):
            self.cfg.set('bind', '0.0.0.0:8000')
            self.cfg.set('workers', 4)
        
        def load(self):
            return app
    
    StandaloneApplication().run()

elif process_type == 'worker':
    # Run Celery worker
    from celery import Celery
    from tasks import celery_app
    
    celery_app.worker_main(['worker', '--loglevel=info'])

elif process_type == 'scheduler':
    # Run Celery beat
    from tasks import celery_app
    
    celery_app.Beat().run()
```

### IX. Disposability

**Maximize robustness with fast startup and graceful shutdown**

```python
# graceful_shutdown.py
import signal
import sys
import time
from flask import Flask

app = Flask(__name__)

class GracefulShutdown:
    def __init__(self):
        self.is_shutting_down = False
        self.active_requests = 0
        
        # Register signal handlers
        signal.signal(signal.SIGTERM, self.handle_sigterm)
        signal.signal(signal.SIGINT, self.handle_sigterm)
    
    def handle_sigterm(self, signum, frame):
        """Handle shutdown signal gracefully"""
        print("Received shutdown signal, draining connections...")
        self.is_shutting_down = True
        
        # Wait for active requests to complete
        timeout = 30  # 30 second grace period
        start = time.time()
        
        while self.active_requests > 0 and (time.time() - start) < timeout:
            print(f"Waiting for {self.active_requests} requests to complete...")
            time.sleep(1)
        
        print("Shutdown complete")
        sys.exit(0)
    
    def track_request(self):
        """Context manager to track active requests"""
        class RequestTracker:
            def __init__(tracker_self, shutdown_handler):
                tracker_self.shutdown = shutdown_handler
            
            def __enter__(tracker_self):
                if tracker_self.shutdown.is_shutting_down:
                    raise Exception("Service is shutting down")
                tracker_self.shutdown.active_requests += 1
            
            def __exit__(tracker_self, *args):
                tracker_self.shutdown.active_requests -= 1
        
        return RequestTracker(self)

shutdown_handler = GracefulShutdown()

@app.before_request
def before_request():
    request.tracker = shutdown_handler.track_request()
    request.tracker.__enter__()

@app.after_request
def after_request(response):
    if hasattr(request, 'tracker'):
        request.tracker.__exit__()
    return response

@app.route('/health')
def health():
    if shutdown_handler.is_shutting_down:
        return {'status': 'draining'}, 503
    return {'status': 'healthy'}
```

### X. Dev/Prod Parity

**Keep development, staging, and production as similar as possible**

```yaml
# docker-compose.yml (matches production Kubernetes)
version: '3.8'

services:
  app:
    build: .
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/myapp
      - REDIS_URL=redis://redis:6379/0
    depends_on:
      - db
      - redis
  
  db:
    image: postgres:15-alpine  # Same version as production
    environment:
      - POSTGRES_DB=myapp
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
  
  redis:
    image: redis:7-alpine  # Same version as production
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

### XI. Logs

**Treat logs as event streams**

```python
# logging_config.py
import logging
import sys
import json
from datetime import datetime

class JSONFormatter(logging.Formatter):
    def format(self, record):
        log_record = {
            'timestamp': datetime.utcnow().isoformat(),
            'level': record.levelname,
            'message': record.getMessage(),
            'logger': record.name,
        }
        
        if record.exc_info:
            log_record['exception'] = self.formatException(record.exc_info)
        
        return json.dumps(log_record)

# Configure logging to stdout
handler = logging.StreamHandler(sys.stdout)
handler.setFormatter(JSONFormatter())

logger = logging.getLogger()
logger.addHandler(handler)
logger.setLevel(logging.INFO)

# Application just writes to stdout
logger.info("Application started")
logger.error("Error occurred", extra={'user_id': 123})

# Log aggregation handled by platform (Fluentd, CloudWatch, etc.)
```

### XII. Admin Processes

**Run admin/management tasks as one-off processes**

```python
# manage.py
import click
from app import db, create_app

@click.group()
def cli():
    """Management commands"""
    pass

@cli.command()
def migrate():
    """Run database migrations"""
    click.echo("Running migrations...")
    # Migration logic
    db.create_all()
    click.echo("Migrations complete")

@cli.command()
def seed():
    """Seed database with initial data"""
    click.echo("Seeding database...")
    # Seeding logic
    click.echo("Seeding complete")

@cli.command()
@click.argument('email')
def create_admin(email):
    """Create admin user"""
    click.echo(f"Creating admin user: {email}")
    # Create admin logic
    click.echo("Admin created")

if __name__ == '__main__':
    cli()
```

```yaml
# Kubernetes Job for one-off tasks
apiVersion: batch/v1
kind: Job
metadata:
  name: db-migration
spec:
  template:
    spec:
      containers:
        - name: migrate
          image: myapp:latest
          command: ["python", "manage.py", "migrate"]
          envFrom:
            - configMapRef:
                name: app-config
            - secretRef:
                name: app-secrets
      restartPolicy: Never
  backoffLimit: 3
```

### Cloud-Native Patterns

### Circuit Breaker

```python
# circuit_breaker.py
from enum import Enum
from datetime import datetime, timedelta
from typing import Callable, Any
import time

class CircuitState(Enum):
    CLOSED = "closed"      # Normal operation
    OPEN = "open"          # Failing, reject requests
    HALF_OPEN = "half_open"  # Testing if service recovered

class CircuitBreaker:
    def __init__(self, failure_threshold: int = 5, 
                 timeout_seconds: int = 60,
                 success_threshold: int = 2):
        self.failure_threshold = failure_threshold
        self.timeout_seconds = timeout_seconds
        self.success_threshold = success_threshold
        
        self.state = CircuitState.CLOSED
        self.failure_count = 0
        self.success_count = 0
        self.last_failure_time = None
    
    def call(self, func: Callable, *args, **kwargs) -> Any:
        """Execute function with circuit breaker protection"""
        if self.state == CircuitState.OPEN:
            if self._should_attempt_reset():
                self.state = CircuitState.HALF_OPEN
            else:
                raise Exception("Circuit breaker is OPEN")
        
        try:
            result = func(*args, **kwargs)
            self._on_success()
            return result
        except Exception as e:
            self._on_failure()
            raise
    
    def _on_success(self):
        """Handle successful call"""
        self.failure_count = 0
        
        if self.state == CircuitState.HALF_OPEN:
            self.success_count += 1
            if self.success_count >= self.success_threshold:
                self.state = CircuitState.CLOSED
                self.success_count = 0
    
    def _on_failure(self):
        """Handle failed call"""
        self.failure_count += 1
        self.last_failure_time = datetime.now()
        self.success_count = 0
        
        if self.failure_count >= self.failure_threshold:
            self.state = CircuitState.OPEN
    
    def _should_attempt_reset(self) -> bool:
        """Check if enough time has passed to try again"""
        return (datetime.now() - self.last_failure_time 
                > timedelta(seconds=self.timeout_seconds))

# Usage
import requests

circuit_breaker = CircuitBreaker(failure_threshold=3, timeout_seconds=30)

def call_external_api():
    return requests.get('https://api.example.com/data', timeout=5)

try:
    response = circuit_breaker.call(call_external_api)
    print(response.json())
except Exception as e:
    print(f"Circuit breaker prevented call or call failed: {e}")
```

### Key Takeaways

1. **Twelve-Factor App** provides cloud-native development principles
2. **Stateless processes** enable horizontal scaling
3. **Config in environment** separates code from configuration
4. **Graceful shutdown** ensures zero-downtime deployments
5. **Circuit breakers** protect against cascading failures

### Next Steps

- Explore microservices architecture patterns
- Learn about service mesh implementations
- Study event-driven architectures

---

## Microservices Architecture in Cloud

# Microservices Architecture in Cloud

### Overview

Microservices architecture decomposes applications into small, independent services that communicate over network protocols. This lesson covers microservices patterns, communication strategies, and implementation best practices in cloud environments.

### Microservices Fundamentals

### Service Decomposition

```python
# Monolith (before)
class ECommerceApplication:
    def create_order(self, user_id, items):
        # User validation
        user = self.validate_user(user_id)
        
        # Inventory check
        self.check_inventory(items)
        
        # Payment processing
        payment = self.process_payment(user, items)
        
        # Order creation
        order = self.save_order(user, items, payment)
        
        # Shipping
        self.create_shipment(order)
        
        # Notification
        self.send_notification(user, order)
        
        return order

# Microservices (after)
# Each service is independent

# user-service/app.py
from flask import Flask, jsonify, request

app = Flask(__name__)

@app.route('/users/<user_id>', methods=['GET'])
def get_user(user_id):
    # User service focused on user management only
    user = db.query(User).filter_by(id=user_id).first()
    return jsonify(user.to_dict())

@app.route('/users/<user_id>/validate', methods=['POST'])
def validate_user(user_id):
    user = db.query(User).filter_by(id=user_id).first()
    return jsonify({'valid': user is not None and user.active})

# inventory-service/app.py
@app.route('/inventory/check', methods=['POST'])
def check_inventory():
    items = request.json['items']
    availability = {}
    
    for item in items:
        stock = db.query(Inventory).filter_by(product_id=item['id']).first()
        availability[item['id']] = stock.quantity >= item['quantity']
    
    return jsonify(availability)

@app.route('/inventory/reserve', methods=['POST'])
def reserve_inventory():
    items = request.json['items']
    reservation_id = str(uuid.uuid4())
    
    # Reserve items with timeout
    for item in items:
        db.execute("""
            UPDATE inventory 
            SET reserved = reserved + :qty,
                reservation_id = :res_id,
                reservation_expires = NOW() + INTERVAL '15 minutes'
            WHERE product_id = :product_id
        """, qty=item['quantity'], res_id=reservation_id, product_id=item['id'])
    
    return jsonify({'reservation_id': reservation_id})

# payment-service/app.py
@app.route('/payments/process', methods=['POST'])
def process_payment():
    data = request.json
    
    # Process payment with external gateway
    payment_result = stripe.Charge.create(
        amount=data['amount'],
        currency='usd',
        source=data['payment_token']
    )
    
    # Store payment record
    payment = Payment(
        transaction_id=payment_result.id,
        amount=data['amount'],
        status='completed'
    )
    db.session.add(payment)
    db.session.commit()
    
    return jsonify(payment.to_dict())

# order-service/app.py (orchestrates other services)
import requests

@app.route('/orders', methods=['POST'])
def create_order():
    data = request.json
    
    try:
        # Call user service
        user_resp = requests.post(
            f'http://user-service/users/{data["user_id"]}/validate'
        )
        if not user_resp.json()['valid']:
            return jsonify({'error': 'Invalid user'}), 400
        
        # Call inventory service
        inventory_resp = requests.post(
            'http://inventory-service/inventory/reserve',
            json={'items': data['items']}
        )
        reservation_id = inventory_resp.json()['reservation_id']
        
        # Call payment service
        payment_resp = requests.post(
            'http://payment-service/payments/process',
            json={
                'amount': data['total'],
                'payment_token': data['payment_token']
            }
        )
        
        # Create order
        order = Order(
            user_id=data['user_id'],
            items=data['items'],
            payment_id=payment_resp.json()['id'],
            reservation_id=reservation_id
        )
        db.session.add(order)
        db.session.commit()
        
        # Publish event for async processing
        publish_event('order.created', order.to_dict())
        
        return jsonify(order.to_dict()), 201
        
    except Exception as e:
        # Compensating transactions
        rollback_order(reservation_id, payment_id)
        raise
```

### Service Communication

### Synchronous Communication (REST)

```python
# service_client.py
import requests
from typing import Optional
import time
from circuit_breaker import CircuitBreaker

class ServiceClient:
    def __init__(self, base_url: str, timeout: int = 5):
        self.base_url = base_url
        self.timeout = timeout
        self.circuit_breaker = CircuitBreaker()
    
    def get(self, path: str, params: Optional[dict] = None):
        """GET request with circuit breaker and retry"""
        return self.circuit_breaker.call(
            self._make_request,
            'GET',
            path,
            params=params
        )
    
    def post(self, path: str, json: Optional[dict] = None):
        """POST request with circuit breaker"""
        return self.circuit_breaker.call(
            self._make_request,
            'POST',
            path,
            json=json
        )
    
    def _make_request(self, method: str, path: str, **kwargs):
        """Make HTTP request with retry logic"""
        url = f"{self.base_url}{path}"
        
        for attempt in range(3):
            try:
                response = requests.request(
                    method,
                    url,
                    timeout=self.timeout,
                    **kwargs
                )
                response.raise_for_status()
                return response.json()
                
            except requests.exceptions.Timeout:
                if attempt == 2:
                    raise
                time.sleep(2 ** attempt)  # Exponential backoff
            
            except requests.exceptions.RequestException as e:
                raise

# Usage
user_service = ServiceClient('http://user-service:8000')
inventory_service = ServiceClient('http://inventory-service:8000')

user = user_service.get('/users/123')
availability = inventory_service.post('/inventory/check', json={'items': [...]})
```

### Asynchronous Communication (Message Queue)

```python
# message_publisher.py
import pika
import json
from typing import Dict, Any

class MessagePublisher:
    def __init__(self, rabbitmq_url: str):
        self.connection = pika.BlockingConnection(
            pika.URLParameters(rabbitmq_url)
        )
        self.channel = self.connection.channel()
    
    def publish_event(self, event_type: str, data: Dict[Any, Any]):
        """Publish event to exchange"""
        exchange = 'events'
        
        # Declare exchange
        self.channel.exchange_declare(
            exchange=exchange,
            exchange_type='topic',
            durable=True
        )
        
        # Publish message
        self.channel.basic_publish(
            exchange=exchange,
            routing_key=event_type,
            body=json.dumps(data),
            properties=pika.BasicProperties(
                delivery_mode=2,  # Persistent
                content_type='application/json'
            )
        )
    
    def close(self):
        self.connection.close()

# message_consumer.py
class MessageConsumer:
    def __init__(self, rabbitmq_url: str, queue_name: str):
        self.connection = pika.BlockingConnection(
            pika.URLParameters(rabbitmq_url)
        )
        self.channel = self.connection.channel()
        self.queue_name = queue_name
        
        # Declare queue
        self.channel.queue_declare(queue=queue_name, durable=True)
    
    def subscribe(self, event_types: list, callback):
        """Subscribe to events"""
        exchange = 'events'
        
        for event_type in event_types:
            self.channel.queue_bind(
                queue=self.queue_name,
                exchange=exchange,
                routing_key=event_type
            )
        
        self.channel.basic_qos(prefetch_count=1)
        self.channel.basic_consume(
            queue=self.queue_name,
            on_message_callback=callback
        )
        
        print(f'Waiting for messages on {self.queue_name}...')
        self.channel.start_consuming()

# notification-service/worker.py
publisher = MessagePublisher('amqp://rabbitmq:5672')
consumer = MessageConsumer('amqp://rabbitmq:5672', 'notifications')

def handle_order_created(ch, method, properties, body):
    """Handle order created event"""
    data = json.loads(body)
    
    # Send notification
    send_email(
        to=data['user_email'],
        subject='Order Confirmation',
        body=f"Order {data['order_id']} created successfully"
    )
    
    # Acknowledge message
    ch.basic_ack(delivery_tag=method.delivery_tag)

# Subscribe to order events
consumer.subscribe(['order.created', 'order.shipped'], handle_order_created)

# shipping-service/worker.py
def handle_order_created(ch, method, properties, body):
    """Handle order created event and create shipment"""
    data = json.loads(body)
    
    # Create shipment
    shipment = create_shipment(data['order_id'], data['items'])
    
    # Publish shipment created event
    publisher.publish_event('shipment.created', {
        'shipment_id': shipment.id,
        'order_id': data['order_id'],
        'tracking_number': shipment.tracking_number
    })
    
    ch.basic_ack(delivery_tag=method.delivery_tag)
```

### gRPC Communication

```protobuf
// user.proto
syntax = "proto3";

package user;

service UserService {
  rpc GetUser(GetUserRequest) returns (User);
  rpc ValidateUser(ValidateUserRequest) returns (ValidateUserResponse);
  rpc CreateUser(CreateUserRequest) returns (User);
}

message User {
  string id = 1;
  string email = 2;
  string name = 3;
  bool active = 4;
}

message GetUserRequest {
  string id = 1;
}

message ValidateUserRequest {
  string id = 1;
}

message ValidateUserResponse {
  bool valid = 1;
  string reason = 2;
}

message CreateUserRequest {
  string email = 1;
  string name = 2;
}
```

```python
# user_service_grpc.py
import grpc
from concurrent import futures
import user_pb2
import user_pb2_grpc

class UserService(user_pb2_grpc.UserServiceServicer):
    def GetUser(self, request, context):
        user = db.query(User).filter_by(id=request.id).first()
        
        if not user:
            context.set_code(grpc.StatusCode.NOT_FOUND)
            context.set_details('User not found')
            return user_pb2.User()
        
        return user_pb2.User(
            id=user.id,
            email=user.email,
            name=user.name,
            active=user.active
        )
    
    def ValidateUser(self, request, context):
        user = db.query(User).filter_by(id=request.id).first()
        
        if not user:
            return user_pb2.ValidateUserResponse(
                valid=False,
                reason='User not found'
            )
        
        if not user.active:
            return user_pb2.ValidateUserResponse(
                valid=False,
                reason='User inactive'
            )
        
        return user_pb2.ValidateUserResponse(valid=True)

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    user_pb2_grpc.add_UserServiceServicer_to_server(UserService(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    server.wait_for_termination()

# user_client.py
import grpc
import user_pb2
import user_pb2_grpc

class UserServiceClient:
    def __init__(self, host: str, port: int):
        self.channel = grpc.insecure_channel(f'{host}:{port}')
        self.stub = user_pb2_grpc.UserServiceStub(self.channel)
    
    def get_user(self, user_id: str):
        request = user_pb2.GetUserRequest(id=user_id)
        return self.stub.GetUser(request)
    
    def validate_user(self, user_id: str):
        request = user_pb2.ValidateUserRequest(id=user_id)
        return self.stub.ValidateUser(request)

# Usage
client = UserServiceClient('user-service', 50051)
user = client.get_user('123')
validation = client.validate_user('123')
```

### Service Discovery

### Consul Integration

```python
# service_registry.py
import consul
import socket

class ServiceRegistry:
    def __init__(self, consul_host: str = 'localhost', consul_port: int = 8500):
        self.consul = consul.Consul(host=consul_host, port=consul_port)
    
    def register_service(self, service_name: str, service_port: int,
                        health_check_path: str = '/health'):
        """Register service with Consul"""
        service_id = f"{service_name}-{socket.gethostname()}"
        
        self.consul.agent.service.register(
            name=service_name,
            service_id=service_id,
            address=socket.gethostbyname(socket.gethostname()),
            port=service_port,
            check=consul.Check.http(
                f"http://localhost:{service_port}{health_check_path}",
                interval='10s',
                timeout='5s'
            )
        )
        
        return service_id
    
    def deregister_service(self, service_id: str):
        """Deregister service from Consul"""
        self.consul.agent.service.deregister(service_id)
    
    def discover_service(self, service_name: str):
        """Discover healthy service instances"""
        _, services = self.consul.health.service(service_name, passing=True)
        
        instances = []
        for service in services:
            instances.append({
                'address': service['Service']['Address'],
                'port': service['Service']['Port']
            })
        
        return instances

# Usage in service
registry = ServiceRegistry()

# Register on startup
service_id = registry.register_service('user-service', 8000)

# Discover other services
inventory_instances = registry.discover_service('inventory-service')
if inventory_instances:
    instance = inventory_instances[0]
    inventory_url = f"http://{instance['address']}:{instance['port']}"

# Deregister on shutdown
registry.deregister_service(service_id)
```

### Kubernetes Service Discovery

```yaml
# user-service.yaml
apiVersion: v1
kind: Service
metadata:
  name: user-service
spec:
  selector:
    app: user-service
  ports:
    - port: 80
      targetPort: 8000
  type: ClusterIP
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: user-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: user-service
  template:
    metadata:
      labels:
        app: user-service
    spec:
      containers:
        - name: user-service
          image: user-service:latest
          ports:
            - containerPort: 8000
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: user-service-secrets
                  key: database-url
```

```python
# Using Kubernetes DNS for service discovery
import requests

# Service discovery via DNS (automatic in Kubernetes)
user_service_url = "http://user-service"  # Resolves to service
inventory_service_url = "http://inventory-service"
payment_service_url = "http://payment-service"

# Cross-namespace discovery
admin_service_url = "http://admin-service.admin-namespace.svc.cluster.local"

# Make request
response = requests.get(f"{user_service_url}/users/123")
```

### Data Management

### Database per Service

```python
# user-service with its own database
# user-service/models.py
from sqlalchemy import create_engine
import os

# Each service has its own database
DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://localhost/users_db')
engine = create_engine(DATABASE_URL)

class User(Base):
    __tablename__ = 'users'
    id = Column(String, primary_key=True)
    email = Column(String, unique=True)
    name = Column(String)

# order-service with its own database
# order-service/models.py
DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://localhost/orders_db')
engine = create_engine(DATABASE_URL)

class Order(Base):
    __tablename__ = 'orders'
    id = Column(String, primary_key=True)
    user_id = Column(String)  # Reference, not foreign key
    status = Column(String)
```

### Saga Pattern for Distributed Transactions

```python
# saga_orchestrator.py
from enum import Enum
from typing import List, Callable
import requests

class SagaStep:
    def __init__(self, name: str, action: Callable, compensate: Callable):
        self.name = name
        self.action = action
        self.compensate = compensate

class SagaOrchestrator:
    def __init__(self):
        self.steps: List[SagaStep] = []
        self.completed_steps: List[SagaStep] = []
    
    def add_step(self, name: str, action: Callable, compensate: Callable):
        """Add step to saga"""
        self.steps.append(SagaStep(name, action, compensate))
    
    def execute(self, context: dict):
        """Execute saga with compensation on failure"""
        try:
            # Execute all steps
            for step in self.steps:
                print(f"Executing: {step.name}")
                result = step.action(context)
                context[step.name] = result
                self.completed_steps.append(step)
            
            return context
            
        except Exception as e:
            print(f"Saga failed at {step.name}: {e}")
            self._compensate(context)
            raise
    
    def _compensate(self, context: dict):
        """Execute compensation for completed steps in reverse"""
        for step in reversed(self.completed_steps):
            try:
                print(f"Compensating: {step.name}")
                step.compensate(context)
            except Exception as e:
                print(f"Compensation failed for {step.name}: {e}")

# Example: Order creation saga
def create_order_saga(user_id: str, items: list, payment_token: str):
    saga = SagaOrchestrator()
    
    # Step 1: Reserve inventory
    def reserve_inventory(ctx):
        response = requests.post(
            'http://inventory-service/reserve',
            json={'items': items}
        )
        return response.json()['reservation_id']
    
    def release_inventory(ctx):
        requests.post(
            'http://inventory-service/release',
            json={'reservation_id': ctx['reserve_inventory']}
        )
    
    saga.add_step('reserve_inventory', reserve_inventory, release_inventory)
    
    # Step 2: Process payment
    def process_payment(ctx):
        response = requests.post(
            'http://payment-service/charge',
            json={'token': payment_token, 'amount': 100}
        )
        return response.json()['payment_id']
    
    def refund_payment(ctx):
        requests.post(
            'http://payment-service/refund',
            json={'payment_id': ctx['process_payment']}
        )
    
    saga.add_step('process_payment', process_payment, refund_payment)
    
    # Step 3: Create order
    def create_order(ctx):
        response = requests.post(
            'http://order-service/orders',
            json={
                'user_id': user_id,
                'items': items,
                'reservation_id': ctx['reserve_inventory'],
                'payment_id': ctx['process_payment']
            }
        )
        return response.json()['order_id']
    
    def cancel_order(ctx):
        requests.post(
            'http://order-service/orders/cancel',
            json={'order_id': ctx['create_order']}
        )
    
    saga.add_step('create_order', create_order, cancel_order)
    
    # Execute saga
    return saga.execute({'user_id': user_id})
```

### API Gateway

```python
# api_gateway.py
from flask import Flask, request, jsonify
import requests
from functools import wraps

app = Flask(__name__)

# Service registry
SERVICES = {
    'user': 'http://user-service:8000',
    'order': 'http://order-service:8000',
    'inventory': 'http://inventory-service:8000',
    'payment': 'http://payment-service:8000'
}

def authenticate(f):
    """Authentication middleware"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        
        if not token:
            return jsonify({'error': 'No token provided'}), 401
        
        # Validate token
        auth_response = requests.post(
            f"{SERVICES['user']}/auth/validate",
            headers={'Authorization': token}
        )
        
        if auth_response.status_code != 200:
            return jsonify({'error': 'Invalid token'}), 401
        
        request.user = auth_response.json()
        return f(*args, **kwargs)
    
    return decorated

def rate_limit(f):
    """Rate limiting middleware"""
    @wraps(f)
    def decorated(*args, **kwargs):
        # Implement rate limiting logic
        return f(*args, **kwargs)
    return decorated

# Route aggregation
@app.route('/api/users/<user_id>/orders', methods=['GET'])
@authenticate
@rate_limit
def get_user_orders(user_id):
    """Aggregate user and order data"""
    # Get user
    user_response = requests.get(f"{SERVICES['user']}/users/{user_id}")
    
    # Get orders
    orders_response = requests.get(
        f"{SERVICES['order']}/orders",
        params={'user_id': user_id}
    )
    
    return jsonify({
        'user': user_response.json(),
        'orders': orders_response.json()
    })

# Request routing
@app.route('/api/<service>/<path:path>', methods=['GET', 'POST', 'PUT', 'DELETE'])
@authenticate
@rate_limit
def proxy_request(service, path):
    """Route request to appropriate service"""
    if service not in SERVICES:
        return jsonify({'error': 'Service not found'}), 404
    
    service_url = f"{SERVICES[service]}/{path}"
    
    resp = requests.request(
        method=request.method,
        url=service_url,
        json=request.get_json() if request.is_json else None,
        params=request.args,
        headers={k: v for k, v in request.headers if k != 'Host'}
    )
    
    return (resp.content, resp.status_code, resp.headers.items())
```

### Key Takeaways

1. **Service decomposition** splits monoliths into independent services
2. **Communication** can be synchronous (REST/gRPC) or asynchronous (messages)
3. **Service discovery** enables dynamic service location
4. **Sagas** handle distributed transactions across services
5. **API gateways** provide single entry point and cross-cutting concerns

### Next Steps

- Explore service mesh architectures
- Learn about event sourcing and CQRS
- Study microservices observability

---

## Service Mesh and API Gateways

# Service Mesh and API Gateways

### Overview

Service meshes and API gateways are infrastructure layers that handle service-to-service communication, security, observability, and traffic management in microservices architectures. This lesson explores Istio, Linkerd, Kong, and API management patterns.

### Service Mesh Fundamentals

### What is a Service Mesh?

A service mesh is a dedicated infrastructure layer for handling service-to-service communication, providing:

- **Traffic Management**: Load balancing, routing, circuit breaking
- **Security**: mTLS, authentication, authorization
- **Observability**: Metrics, logs, traces
- **Resilience**: Retries, timeouts, fault injection

### Istio Architecture

```yaml
# Install Istio
# istioctl install --set profile=demo

# Enable automatic sidecar injection
apiVersion: v1
kind: Namespace
metadata:
  name: production
  labels:
    istio-injection: enabled
---
# Deploy application
apiVersion: apps/v1
kind: Deployment
metadata:
  name: user-service
  namespace: production
spec:
  replicas: 3
  selector:
    matchLabels:
      app: user-service
  template:
    metadata:
      labels:
        app: user-service
        version: v1
    spec:
      containers:
        - name: user-service
          image: user-service:v1
          ports:
            - containerPort: 8000
          env:
            - name: VERSION
              value: "v1"
```

### Traffic Management

**Virtual Service (Request Routing)**

```yaml
# virtual-service.yaml
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: user-service
spec:
  hosts:
    - user-service
  http:
    # Canary deployment: 90% v1, 10% v2
    - match:
        - headers:
            canary:
              exact: "true"
      route:
        - destination:
            host: user-service
            subset: v2
          weight: 100
    
    - route:
        - destination:
            host: user-service
            subset: v1
          weight: 90
        - destination:
            host: user-service
            subset: v2
          weight: 10
---
# Destination Rule (Define subsets)
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: user-service
spec:
  host: user-service
  trafficPolicy:
    loadBalancer:
      simple: LEAST_REQUEST
    connectionPool:
      tcp:
        maxConnections: 100
      http:
        http1MaxPendingRequests: 10
        maxRequestsPerConnection: 2
    outlierDetection:
      consecutive5xxErrors: 5
      interval: 30s
      baseEjectionTime: 30s
      maxEjectionPercent: 50
  subsets:
    - name: v1
      labels:
        version: v1
    - name: v2
      labels:
        version: v2
```

**Traffic Splitting**

```yaml
# A/B testing
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: ab-test
spec:
  hosts:
    - myapp.example.com
  http:
    # Route mobile users to v2
    - match:
        - headers:
            user-agent:
              regex: ".*Mobile.*"
      route:
        - destination:
            host: myapp
            subset: v2
    
    # Default route to v1
    - route:
        - destination:
            host: myapp
            subset: v1
```

**Circuit Breaking**

```yaml
# circuit-breaker.yaml
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: payment-service
spec:
  host: payment-service
  trafficPolicy:
    connectionPool:
      tcp:
        maxConnections: 10
      http:
        http1MaxPendingRequests: 5
        maxRequestsPerConnection: 1
    outlierDetection:
      consecutiveErrors: 3
      interval: 30s
      baseEjectionTime: 60s
      maxEjectionPercent: 100
      minHealthPercent: 50
```

**Fault Injection**

```yaml
# fault-injection.yaml
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: chaos-testing
spec:
  hosts:
    - order-service
  http:
    - fault:
        # Inject 500ms delay for 10% of requests
        delay:
          percentage:
            value: 10.0
          fixedDelay: 500ms
        
        # Abort 5% of requests with 503
        abort:
          percentage:
            value: 5.0
          httpStatus: 503
      
      route:
        - destination:
            host: order-service
```

**Retry Policy**

```yaml
# retry-policy.yaml
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: resilient-service
spec:
  hosts:
    - payment-service
  http:
    - retries:
        attempts: 3
        perTryTimeout: 2s
        retryOn: 5xx,reset,connect-failure,refused-stream
      
      timeout: 10s
      
      route:
        - destination:
            host: payment-service
```

### Security

**mTLS (Mutual TLS)**

```yaml
# peer-authentication.yaml
apiVersion: security.istio.io/v1beta1
kind: PeerAuthentication
metadata:
  name: default
  namespace: production
spec:
  mtls:
    mode: STRICT  # Enforce mTLS for all services
---
# Destination rule for mTLS
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: mtls-default
  namespace: production
spec:
  host: "*.production.svc.cluster.local"
  trafficPolicy:
    tls:
      mode: ISTIO_MUTUAL  # Use Istio's mTLS
```

**Authorization Policies**

```yaml
# authorization-policy.yaml
apiVersion: security.istio.io/v1beta1
kind: AuthorizationPolicy
metadata:
  name: user-service-authz
  namespace: production
spec:
  selector:
    matchLabels:
      app: user-service
  
  action: ALLOW
  
  rules:
    # Allow GET from any service
    - from:
        - source:
            principals: ["cluster.local/ns/production/sa/*"]
      to:
        - operation:
            methods: ["GET"]
    
    # Allow POST only from API gateway
    - from:
        - source:
            principals: ["cluster.local/ns/production/sa/api-gateway"]
      to:
        - operation:
            methods: ["POST", "PUT", "DELETE"]
---
# Deny all by default
apiVersion: security.istio.io/v1beta1
kind: AuthorizationPolicy
metadata:
  name: deny-all
  namespace: production
spec:
  {}  # Empty spec = deny all
```

**JWT Authentication**

```yaml
# jwt-auth.yaml
apiVersion: security.istio.io/v1beta1
kind: RequestAuthentication
metadata:
  name: jwt-auth
  namespace: production
spec:
  selector:
    matchLabels:
      app: api-gateway
  jwtRules:
    - issuer: "https://auth.example.com"
      jwksUri: "https://auth.example.com/.well-known/jwks.json"
      audiences:
        - "api.example.com"
---
# Require valid JWT
apiVersion: security.istio.io/v1beta1
kind: AuthorizationPolicy
metadata:
  name: require-jwt
spec:
  selector:
    matchLabels:
      app: api-gateway
  action: ALLOW
  rules:
    - from:
        - source:
            requestPrincipals: ["*"]
```

### Observability

**Telemetry Collection**

```yaml
# telemetry.yaml
apiVersion: telemetry.istio.io/v1alpha1
kind: Telemetry
metadata:
  name: custom-metrics
  namespace: production
spec:
  metrics:
    - providers:
        - name: prometheus
      dimensions:
        request_protocol: request.protocol
        response_code: response.code
        source_service: source.service.name
        destination_service: destination.service.name
      overrides:
        - match:
            metric: REQUEST_COUNT
          tagOverrides:
            response_code:
              value: "response.code"
```

**Distributed Tracing**

```yaml
# Enable tracing with Jaeger
apiVersion: install.istio.io/v1alpha1
kind: IstioOperator
spec:
  meshConfig:
    enableTracing: true
    defaultConfig:
      tracing:
        sampling: 100.0  # 100% sampling for demo
        zipkin:
          address: jaeger-collector.istio-system:9411
```

### Linkerd Service Mesh

### Installation and Setup

```bash
# Install Linkerd CLI
curl -sL https://run.linkerd.io/install | sh

# Check prerequisites
linkerd check --pre

# Install Linkerd
linkerd install | kubectl apply -f -

# Verify installation
linkerd check

# Install viz extension for observability
linkerd viz install | kubectl apply -f -
```

### Inject Linkerd Proxy

```yaml
# Automatic injection
apiVersion: v1
kind: Namespace
metadata:
  name: production
  annotations:
    linkerd.io/inject: enabled
---
# Manual injection via annotation
apiVersion: apps/v1
kind: Deployment
metadata:
  name: user-service
  annotations:
    linkerd.io/inject: enabled
spec:
  replicas: 3
  template:
    spec:
      containers:
        - name: user-service
          image: user-service:latest
```

### Traffic Split (Canary)

```yaml
# traffic-split.yaml
apiVersion: split.smi-spec.io/v1alpha1
kind: TrafficSplit
metadata:
  name: user-service-split
spec:
  service: user-service
  backends:
    - service: user-service-v1
      weight: 900  # 90%
    - service: user-service-v2
      weight: 100  # 10%
---
# Services for each version
apiVersion: v1
kind: Service
metadata:
  name: user-service-v1
spec:
  selector:
    app: user-service
    version: v1
  ports:
    - port: 80
---
apiVersion: v1
kind: Service
metadata:
  name: user-service-v2
spec:
  selector:
    app: user-service
    version: v2
  ports:
    - port: 80
```

### API Gateway Patterns

### Kong API Gateway

**Installation**

```yaml
# kong-deployment.yaml
apiVersion: v1
kind: Service
metadata:
  name: kong-proxy
spec:
  type: LoadBalancer
  ports:
    - name: proxy
      port: 80
      targetPort: 8000
    - name: proxy-ssl
      port: 443
      targetPort: 8443
  selector:
    app: kong
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: kong
spec:
  replicas: 2
  selector:
    matchLabels:
      app: kong
  template:
    metadata:
      labels:
        app: kong
    spec:
      containers:
        - name: kong
          image: kong:3.0
          env:
            - name: KONG_DATABASE
              value: "postgres"
            - name: KONG_PG_HOST
              value: "postgres"
            - name: KONG_PROXY_ACCESS_LOG
              value: "/dev/stdout"
            - name: KONG_ADMIN_ACCESS_LOG
              value: "/dev/stdout"
            - name: KONG_PROXY_ERROR_LOG
              value: "/dev/stderr"
            - name: KONG_ADMIN_ERROR_LOG
              value: "/dev/stderr"
          ports:
            - containerPort: 8000
            - containerPort: 8443
            - containerPort: 8001
            - containerPort: 8444
```

**API Configuration**

```yaml
# kong-ingress.yaml
apiVersion: configuration.konghq.com/v1
kind: KongPlugin
metadata:
  name: rate-limiting
plugin: rate-limiting
config:
  minute: 100
  policy: local
---
apiVersion: configuration.konghq.com/v1
kind: KongPlugin
metadata:
  name: jwt-auth
plugin: jwt
---
apiVersion: configuration.konghq.com/v1
kind: KongPlugin
metadata:
  name: cors
plugin: cors
config:
  origins:
    - "*"
  methods:
    - GET
    - POST
    - PUT
    - DELETE
  headers:
    - Accept
    - Authorization
    - Content-Type
  credentials: true
  max_age: 3600
---
# Apply plugins to ingress
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: api-ingress
  annotations:
    konghq.com/plugins: rate-limiting,jwt-auth,cors
    konghq.com/strip-path: "true"
spec:
  ingressClassName: kong
  rules:
    - host: api.example.com
      http:
        paths:
          - path: /users
            pathType: Prefix
            backend:
              service:
                name: user-service
                port:
                  number: 80
          
          - path: /orders
            pathType: Prefix
            backend:
              service:
                name: order-service
                port:
                  number: 80
```

### AWS API Gateway

```python
# api_gateway_setup.py
import boto3
import json

class AWSAPIGateway:
    def __init__(self):
        self.client = boto3.client('apigatewayv2')
    
    def create_http_api(self, name: str, target_url: str):
        """Create HTTP API with Lambda integration"""
        # Create API
        api = self.client.create_api(
            Name=name,
            ProtocolType='HTTP',
            Target=target_url
        )
        
        # Create stage
        stage = self.client.create_stage(
            ApiId=api['ApiId'],
            StageName='production',
            AutoDeploy=True
        )
        
        # Add throttling
        self.client.update_stage(
            ApiId=api['ApiId'],
            StageName='production',
            RouteSettings={
                '*': {
                    'ThrottlingBurstLimit': 5000,
                    'ThrottlingRateLimit': 10000
                }
            }
        )
        
        return api
    
    def add_jwt_authorizer(self, api_id: str, issuer: str, audience: list):
        """Add JWT authorizer"""
        authorizer = self.client.create_authorizer(
            ApiId=api_id,
            AuthorizerType='JWT',
            IdentitySource=['$request.header.Authorization'],
            Name='jwt-authorizer',
            JwtConfiguration={
                'Audience': audience,
                'Issuer': issuer
            }
        )
        
        return authorizer
    
    def add_cors(self, api_id: str):
        """Configure CORS"""
        self.client.update_api(
            ApiId=api_id,
            CorsConfiguration={
                'AllowOrigins': ['*'],
                'AllowMethods': ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
                'AllowHeaders': ['Content-Type', 'Authorization'],
                'MaxAge': 3600,
                'AllowCredentials': True
            }
        )

# Usage
gateway = AWSAPIGateway()

# Create API
api = gateway.create_http_api(
    'my-api',
    'https://my-backend.execute-api.us-east-1.amazonaws.com'
)

# Add authorizer
gateway.add_jwt_authorizer(
    api['ApiId'],
    'https://cognito-idp.us-east-1.amazonaws.com/us-east-1_xxxxx',
    ['my-app-client-id']
)

# Configure CORS
gateway.add_cors(api['ApiId'])

print(f"API Endpoint: {api['ApiEndpoint']}")
```

### GraphQL Gateway

```python
# graphql_gateway.py
from ariadne import QueryType, MutationType, make_executable_schema
from ariadne.asgi import GraphQL
import requests

# Schema definition
type_defs = """
    type Query {
        user(id: ID!): User
        orders(userId: ID!): [Order]
    }
    
    type Mutation {
        createOrder(userId: ID!, items: [OrderItemInput!]!): Order
    }
    
    type User {
        id: ID!
        email: String!
        name: String!
        orders: [Order]
    }
    
    type Order {
        id: ID!
        userId: ID!
        items: [OrderItem]
        total: Float!
    }
    
    type OrderItem {
        productId: ID!
        quantity: Int!
        price: Float!
    }
    
    input OrderItemInput {
        productId: ID!
        quantity: Int!
    }
"""

query = QueryType()
mutation = MutationType()

# Resolvers that aggregate multiple services
@query.field("user")
async def resolve_user(obj, info, id):
    # Call user service
    response = requests.get(f'http://user-service/users/{id}')
    return response.json()

@query.field("orders")
async def resolve_orders(obj, info, userId):
    # Call order service
    response = requests.get(
        f'http://order-service/orders',
        params={'userId': userId}
    )
    return response.json()

# Field resolver for nested data
@query.field("User")
async def resolve_user_orders(user, info):
    # Lazy load orders
    response = requests.get(
        f'http://order-service/orders',
        params={'userId': user['id']}
    )
    return response.json()

@mutation.field("createOrder")
async def resolve_create_order(obj, info, userId, items):
    # Call order service
    response = requests.post(
        f'http://order-service/orders',
        json={
            'userId': userId,
            'items': items
        }
    )
    return response.json()

# Create executable schema
schema = make_executable_schema(type_defs, query, mutation)

# ASGI application
app = GraphQL(schema)
```

### API Gateway Patterns

### Rate Limiting

```python
# rate_limiter.py
import redis
from functools import wraps
from flask import request, jsonify
import time

class RateLimiter:
    def __init__(self, redis_client):
        self.redis = redis_client
    
    def limit(self, key_func, limit: int, window: int):
        """Rate limit decorator"""
        def decorator(f):
            @wraps(f)
            def wrapped(*args, **kwargs):
                # Get rate limit key
                key = key_func(request)
                rate_key = f"rate_limit:{key}"
                
                # Sliding window counter
                now = time.time()
                window_start = now - window
                
                # Remove old entries
                self.redis.zremrangebyscore(rate_key, 0, window_start)
                
                # Count requests in window
                request_count = self.redis.zcard(rate_key)
                
                if request_count >= limit:
                    return jsonify({
                        'error': 'Rate limit exceeded',
                        'retry_after': window
                    }), 429
                
                # Add current request
                self.redis.zadd(rate_key, {now: now})
                self.redis.expire(rate_key, window)
                
                return f(*args, **kwargs)
            
            return wrapped
        return decorator

# Usage
redis_client = redis.Redis(host='localhost', port=6379)
rate_limiter = RateLimiter(redis_client)

def get_client_ip(request):
    return request.remote_addr

@app.route('/api/users')
@rate_limiter.limit(get_client_ip, limit=100, window=60)  # 100 req/min
def get_users():
    return jsonify({'users': []})
```

### Key Takeaways

1. **Service meshes** handle cross-cutting concerns like security and observability
2. **Istio** provides comprehensive traffic management and security features
3. **Linkerd** offers lightweight, performant service mesh
4. **API gateways** provide single entry point for external clients
5. **Rate limiting** and **authentication** protect backend services

### Next Steps

- Explore emerging cloud trends
- Learn about cloud certification paths
- Study advanced security patterns

---

## Emerging Cloud Trends and Technologies

# Emerging Cloud Trends and Technologies

### Overview

The cloud computing landscape continues to evolve rapidly with new technologies and paradigms. This lesson explores cutting-edge trends including serverless containers, WebAssembly, edge AI, quantum computing, and sustainability initiatives.

### Serverless Containers

### AWS Fargate and Lambda Evolution

```python
# lambda_container.py
# Deploying container images to AWS Lambda
import boto3
import docker

class LambdaContainerDeployment:
    def __init__(self):
        self.ecr = boto3.client('ecr')
        self.lambda_client = boto3.client('lambda')
        self.docker_client = docker.from_env()
    
    def deploy_container_to_lambda(self, image_name: str, function_name: str):
        """Deploy Docker container as Lambda function"""
        
        # Build and push to ECR
        ecr_uri = self._push_to_ecr(image_name)
        
        # Create or update Lambda function
        try:
            self.lambda_client.create_function(
                FunctionName=function_name,
                PackageType='Image',
                Code={'ImageUri': ecr_uri},
                Role='arn:aws:iam::account:role/lambda-role',
                Timeout=900,  # 15 minutes max
                MemorySize=10240,  # Up to 10GB
                Environment={
                    'Variables': {
                        'ENV': 'production'
                    }
                }
            )
        except self.lambda_client.exceptions.ResourceConflictException:
            self.lambda_client.update_function_code(
                FunctionName=function_name,
                ImageUri=ecr_uri
            )
    
    def _push_to_ecr(self, image_name: str) -> str:
        """Build and push container to ECR"""
        repo_name = image_name.split(':')[0]
        
        # Create ECR repository
        try:
            repo = self.ecr.create_repository(repositoryName=repo_name)
        except self.ecr.exceptions.RepositoryAlreadyExistsException:
            repo = self.ecr.describe_repositories(
                repositoryNames=[repo_name]
            )['repositories'][0]
        
        ecr_uri = repo['repositoryUri']
        
        # Build and tag image
        image = self.docker_client.images.build(
            path='.',
            tag=f"{ecr_uri}:latest"
        )[0]
        
        # Push to ECR
        auth_token = self.ecr.get_authorization_token()
        self.docker_client.images.push(f"{ecr_uri}:latest")
        
        return f"{ecr_uri}:latest"

# Dockerfile for Lambda
"""
FROM public.ecr.aws/lambda/python:3.11

# Copy requirements
COPY requirements.txt .
RUN pip install -r requirements.txt

# Copy function code
COPY app.py .

# Set handler
CMD ["app.handler"]
"""
```

### Google Cloud Run Jobs

```yaml
# cloudrun-job.yaml
apiVersion: run.googleapis.com/v1
kind: Job
metadata:
  name: data-processor
  namespace: 'my-project'
spec:
  template:
    spec:
      template:
        spec:
          containers:
            - image: gcr.io/my-project/data-processor:latest
              resources:
                limits:
                  cpu: '4'
                  memory: 16Gi
              env:
                - name: PROCESSING_MODE
                  value: batch
          
          taskCount: 10  # Run 10 parallel tasks
          
          retryPolicy:
            maxRetries: 3
```

### WebAssembly (Wasm) in Cloud

### WebAssembly on Edge

```rust
// wasm_edge_function.rs
use worker::*;

#[event(fetch)]
pub async fn main(req: Request, env: Env, _ctx: Context) -> Result<Response> {
    let router = Router::new();
    
    router
        .get("/", |_, _| Response::ok("Hello from Wasm!"))
        .get_async("/api/data", |req, ctx| async move {
            // Fast, secure execution at the edge
            let data = fetch_data().await?;
            Response::from_json(&data)
        })
        .run(req, env)
        .await
}

async fn fetch_data() -> Result<Vec<String>> {
    // Process data in WebAssembly
    Ok(vec!["item1".to_string(), "item2".to_string()])
}
```

### WASI (WebAssembly System Interface)

```python
# wasm_host.py
from wasmtime import Store, Module, Instance, Func, FuncType

class WasmRuntime:
    def __init__(self, wasm_file: str):
        self.store = Store()
        
        # Load Wasm module
        with open(wasm_file, 'rb') as f:
            self.module = Module(self.store.engine, f.read())
        
        # Host functions
        self.imports = self._create_imports()
        
        # Create instance
        self.instance = Instance(self.store, self.module, self.imports)
    
    def _create_imports(self):
        """Define host functions available to Wasm"""
        def log(msg_ptr: int, msg_len: int):
            # Read string from Wasm memory
            memory = self.instance.exports(self.store)['memory']
            msg = memory.read(self.store, msg_ptr, msg_len).decode('utf-8')
            print(f"[Wasm]: {msg}")
        
        log_func = Func(
            self.store,
            FuncType([ValType.i32(), ValType.i32()], []),
            log
        )
        
        return [log_func]
    
    def call_function(self, name: str, *args):
        """Call exported Wasm function"""
        func = self.instance.exports(self.store)[name]
        return func(self.store, *args)

# Usage
runtime = WasmRuntime('module.wasm')
result = runtime.call_function('process_data', 42)
```

### Edge AI and ML

### TensorFlow Lite on Edge

```python
# edge_ai_inference.py
import tflite_runtime.interpreter as tflite
import numpy as np
from PIL import Image

class EdgeAIModel:
    def __init__(self, model_path: str):
        # Load TensorFlow Lite model
        self.interpreter = tflite.Interpreter(model_path=model_path)
        self.interpreter.allocate_tensors()
        
        self.input_details = self.interpreter.get_input_details()
        self.output_details = self.interpreter.get_output_details()
    
    def preprocess_image(self, image_path: str) -> np.ndarray:
        """Preprocess image for model"""
        image = Image.open(image_path)
        image = image.resize((224, 224))
        image = np.array(image, dtype=np.float32)
        image = image / 255.0  # Normalize
        image = np.expand_dims(image, axis=0)
        return image
    
    def predict(self, image_path: str):
        """Run inference on edge device"""
        # Preprocess
        input_data = self.preprocess_image(image_path)
        
        # Set input tensor
        self.interpreter.set_tensor(
            self.input_details[0]['index'],
            input_data
        )
        
        # Run inference
        self.interpreter.invoke()
        
        # Get output
        output_data = self.interpreter.get_tensor(
            self.output_details[0]['index']
        )
        
        return output_data

# Deploy to edge (Lambda@Edge, CloudFlare Workers, etc.)
model = EdgeAIModel('model.tflite')

def lambda_handler(event, context):
    """Edge AI Lambda function"""
    image_url = event['queryStringParameters']['image']
    
    # Download image
    import urllib.request
    urllib.request.urlretrieve(image_url, '/tmp/image.jpg')
    
    # Run inference
    prediction = model.predict('/tmp/image.jpg')
    
    return {
        'statusCode': 200,
        'body': json.dumps({
            'prediction': prediction.tolist()
        })
    }
```

### Federated Learning

```python
# federated_learning.py
import tensorflow as tf
import tensorflow_federated as tff

class FederatedLearning:
    def __init__(self, model_fn):
        self.model_fn = model_fn
        self.iterative_process = tff.learning.build_federated_averaging_process(
            model_fn,
            client_optimizer_fn=lambda: tf.keras.optimizers.SGD(0.02),
            server_optimizer_fn=lambda: tf.keras.optimizers.SGD(1.0)
        )
        self.state = self.iterative_process.initialize()
    
    def train_round(self, federated_data):
        """Execute one round of federated training"""
        self.state, metrics = self.iterative_process.next(
            self.state,
            federated_data
        )
        return metrics
    
    def get_model_weights(self):
        """Get current model weights"""
        return self.iterative_process.get_model_weights(self.state)

# Edge devices train locally, send only updates
def create_keras_model():
    return tf.keras.models.Sequential([
        tf.keras.layers.Dense(10, activation='relu', input_shape=(784,)),
        tf.keras.layers.Dense(10, activation='softmax')
    ])

# Federated training
fl = FederatedLearning(
    tff.learning.from_keras_model(
        create_keras_model,
        input_spec=...,
        loss=tf.keras.losses.SparseCategoricalCrossentropy(),
        metrics=[tf.keras.metrics.SparseCategoricalAccuracy()]
    )
)

# Train on distributed edge devices
for round_num in range(100):
    metrics = fl.train_round(federated_train_data[round_num])
    print(f'Round {round_num}: {metrics}')
```

### Quantum Computing as a Service

### AWS Braket

```python
# quantum_circuit.py
from braket.circuits import Circuit
from braket.devices import LocalSimulator
import numpy as np

class QuantumAlgorithm:
    def __init__(self):
        self.device = LocalSimulator()
    
    def create_bell_state(self):
        """Create Bell state (quantum entanglement)"""
        circuit = Circuit()
        
        # Apply Hadamard gate to qubit 0
        circuit.h(0)
        
        # Apply CNOT gate
        circuit.cnot(0, 1)
        
        return circuit
    
    def run_circuit(self, circuit, shots=1000):
        """Run quantum circuit"""
        result = self.device.run(circuit, shots=shots).result()
        return result.measurement_counts
    
    def quantum_fourier_transform(self, n_qubits):
        """Quantum Fourier Transform"""
        circuit = Circuit()
        
        for i in range(n_qubits):
            circuit.h(i)
            for j in range(i + 1, n_qubits):
                angle = np.pi / (2 ** (j - i))
                circuit.cphaseshift(i, j, angle)
        
        # Swap qubits
        for i in range(n_qubits // 2):
            circuit.swap(i, n_qubits - i - 1)
        
        return circuit

# Usage
qa = QuantumAlgorithm()

# Create and run Bell state
bell_circuit = qa.create_bell_state()
results = qa.run_circuit(bell_circuit)
print(f"Bell state results: {results}")

# Quantum Fourier Transform
qft_circuit = qa.quantum_fourier_transform(3)
qft_results = qa.run_circuit(qft_circuit)
```

### Quantum Error Correction

```python
# quantum_error_correction.py
from braket.circuits import Circuit

def create_bit_flip_code():
    """3-qubit bit flip error correction"""
    circuit = Circuit()
    
    # Encode: |ψ⟩ → |ψψψ⟩
    circuit.cnot(0, 1)
    circuit.cnot(0, 2)
    
    # Syndrome measurement
    circuit.cnot(0, 3)
    circuit.cnot(1, 3)
    circuit.cnot(1, 4)
    circuit.cnot(2, 4)
    
    # Error correction
    circuit.ccnot(3, 4, 0)  # Correct qubit 0 if needed
    
    return circuit
```

### Green Cloud Computing

### Carbon-Aware Computing

```python
# carbon_aware_scheduling.py
import requests
from datetime import datetime, timedelta
from typing import List, Dict
import boto3

class CarbonAwareScheduler:
    def __init__(self, api_key: str):
        self.api_key = api_key
        self.base_url = "https://api.electricitymap.org/v3"
    
    def get_carbon_intensity(self, zone: str) -> Dict:
        """Get current carbon intensity for region"""
        headers = {'auth-token': self.api_key}
        response = requests.get(
            f"{self.base_url}/carbon-intensity/latest",
            params={'zone': zone},
            headers=headers
        )
        return response.json()
    
    def get_carbon_forecast(self, zone: str) -> List[Dict]:
        """Get carbon intensity forecast"""
        headers = {'auth-token': self.api_key}
        response = requests.get(
            f"{self.base_url}/carbon-intensity/forecast",
            params={'zone': zone},
            headers=headers
        )
        return response.json()
    
    def find_optimal_execution_time(self, zone: str, 
                                    duration_hours: int = 1) -> datetime:
        """Find time with lowest carbon intensity"""
        forecast = self.get_carbon_forecast(zone)
        
        # Find minimum carbon intensity window
        min_intensity = float('inf')
        optimal_time = None
        
        for period in forecast:
            if period['carbonIntensity'] < min_intensity:
                min_intensity = period['carbonIntensity']
                optimal_time = datetime.fromisoformat(
                    period['datetime'].replace('Z', '+00:00')
                )
        
        return optimal_time
    
    def schedule_batch_job(self, job_config: Dict):
        """Schedule batch job at optimal carbon time"""
        # Map AWS region to electricity zone
        region_zone_map = {
            'us-east-1': 'US-CAR-CPLE',
            'eu-west-1': 'IE',
            'ap-southeast-1': 'SG'
        }
        
        zone = region_zone_map.get(job_config['region'])
        optimal_time = self.find_optimal_execution_time(zone)
        
        # Schedule using AWS Batch or Step Functions
        batch = boto3.client('batch', region_name=job_config['region'])
        
        response = batch.submit_job(
            jobName=job_config['job_name'],
            jobQueue=job_config['queue'],
            jobDefinition=job_config['definition'],
            schedulingPriorityOverride=1,
            # Schedule for optimal carbon time
            timeout={'attemptDurationSeconds': 3600}
        )
        
        return {
            'job_id': response['jobId'],
            'optimal_time': optimal_time,
            'carbon_intensity': self.get_carbon_intensity(zone)
        }

# Usage
scheduler = CarbonAwareScheduler(api_key='your-api-key')

# Schedule data processing job when carbon intensity is lowest
job_result = scheduler.schedule_batch_job({
    'job_name': 'data-processing',
    'region': 'us-east-1',
    'queue': 'batch-queue',
    'definition': 'processing-job-def'
})

print(f"Job scheduled for: {job_result['optimal_time']}")
print(f"Carbon intensity: {job_result['carbon_intensity']} gCO2/kWh")
```

### Sustainability Metrics

```python
# cloud_sustainability.py
from dataclasses import dataclass
from typing import Dict
from decimal import Decimal

@dataclass
class CloudResourceUsage:
    cpu_hours: Decimal
    memory_gb_hours: Decimal
    storage_gb_hours: Decimal
    network_gb: Decimal
    region: str

class SustainabilityCalculator:
    # Average PUE (Power Usage Effectiveness) by provider
    PUE = {
        'aws': 1.2,
        'azure': 1.125,
        'gcp': 1.11
    }
    
    # Carbon intensity by region (gCO2/kWh)
    CARBON_INTENSITY = {
        'us-east-1': 415,    # Virginia
        'us-west-2': 120,    # Oregon (hydroelectric)
        'eu-west-1': 290,    # Ireland
        'eu-north-1': 8,     # Stockholm (very low carbon)
    }
    
    def calculate_power_consumption(self, usage: CloudResourceUsage,
                                   provider: str) -> Decimal:
        """Calculate estimated power consumption in kWh"""
        # Simplified power model
        cpu_power = usage.cpu_hours * Decimal('0.05')  # 50W per core
        memory_power = usage.memory_gb_hours * Decimal('0.004')  # 4W per GB
        storage_power = usage.storage_gb_hours * Decimal('0.0001')  # 0.1W per GB
        
        total_power = (cpu_power + memory_power + storage_power) * \
                     Decimal(str(self.PUE[provider]))
        
        return total_power
    
    def calculate_carbon_emissions(self, usage: CloudResourceUsage,
                                   provider: str) -> Dict:
        """Calculate carbon emissions in kgCO2"""
        power_kwh = self.calculate_power_consumption(usage, provider)
        
        carbon_intensity = Decimal(str(
            self.CARBON_INTENSITY.get(usage.region, 500)
        ))
        
        # Convert gCO2 to kgCO2
        carbon_kg = (power_kwh * carbon_intensity) / 1000
        
        return {
            'power_kwh': float(power_kwh),
            'carbon_kg': float(carbon_kg),
            'carbon_intensity': float(carbon_intensity),
            'pue': self.PUE[provider]
        }
    
    def compare_regions(self, usage: CloudResourceUsage,
                       provider: str) -> Dict:
        """Compare carbon emissions across regions"""
        results = {}
        
        for region in self.CARBON_INTENSITY.keys():
            usage.region = region
            emissions = self.calculate_carbon_emissions(usage, provider)
            results[region] = emissions['carbon_kg']
        
        # Sort by lowest emissions
        sorted_regions = sorted(results.items(), key=lambda x: x[1])
        
        return {
            'results': results,
            'optimal_region': sorted_regions[0][0],
            'savings_kg': sorted_regions[-1][1] - sorted_regions[0][1]
        }

# Usage
calculator = SustainabilityCalculator()

usage = CloudResourceUsage(
    cpu_hours=Decimal('1000'),
    memory_gb_hours=Decimal('2000'),
    storage_gb_hours=Decimal('10000'),
    network_gb=Decimal('500'),
    region='us-east-1'
)

emissions = calculator.calculate_carbon_emissions(usage, 'aws')
print(f"Carbon emissions: {emissions['carbon_kg']:.2f} kgCO2")

comparison = calculator.compare_regions(usage, 'aws')
print(f"Optimal region: {comparison['optimal_region']}")
print(f"Potential savings: {comparison['savings_kg']:.2f} kgCO2")
```

### Confidential Computing

### Intel SGX and AMD SEV

```python
# confidential_computing.py
import boto3

class ConfidentialComputing:
    def __init__(self):
        self.ec2 = boto3.client('ec2')
    
    def launch_confidential_instance(self, ami_id: str):
        """Launch EC2 instance with AMD SEV"""
        response = self.ec2.run_instances(
            ImageId=ami_id,
            InstanceType='m6a.xlarge',  # AMD EPYC with SEV
            MinCount=1,
            MaxCount=1,
            CpuOptions={
                'AmdSevSnp': 'enabled'  # Enable AMD SEV-SNP
            },
            MetadataOptions={
                'HttpTokens': 'required',
                'HttpPutResponseHopLimit': 1
            }
        )
        
        return response['Instances'][0]['InstanceId']

# Azure Confidential Computing
"""
# Deploy confidential VM
az vm create \
  --resource-group myResourceGroup \
  --name myConfidentialVM \
  --size Standard_DC4s_v3 \
  --image Ubuntu2204 \
  --security-type ConfidentialVM \
  --enable-vtpm true \
  --enable-secure-boot true
"""
```

### Key Takeaways

1. **Serverless containers** combine flexibility of containers with serverless benefits
2. **WebAssembly** enables fast, secure edge computing
3. **Edge AI** brings inference closer to data sources
4. **Quantum computing** offers exponential speedups for specific problems
5. **Green cloud** focuses on sustainability and carbon reduction

### Next Steps

- Explore cloud certifications
- Study multi-cloud architectures
- Learn about cloud security frameworks

---

## Cloud Certifications and Career Paths

# Cloud Certifications and Career Paths

### Overview

Cloud computing certifications validate your expertise and boost career opportunities. This lesson covers major cloud certifications from AWS, Azure, and Google Cloud, along with career paths, study strategies, and industry insights.

### AWS Certifications

### Foundational Level

**AWS Certified Cloud Practitioner**

- **Target**: Entry-level, non-technical roles
- **Prerequisites**: None
- **Duration**: 90 minutes
- **Cost**: $100
- **Topics**:
  - Cloud concepts (26%)
  - Security and compliance (25%)
  - Technology (33%)
  - Billing and pricing (16%)

**Study Plan**:
```python
# study_tracker.py
from dataclasses import dataclass
from datetime import datetime, timedelta
from typing import List

@dataclass
class StudyTopic:
    name: str
    hours_required: int
    completed_hours: int = 0
    
    @property
    def progress_percentage(self) -> float:
        return (self.completed_hours / self.hours_required) * 100

class CertificationStudyPlan:
    def __init__(self, cert_name: str, exam_date: datetime):
        self.cert_name = cert_name
        self.exam_date = exam_date
        self.topics: List[StudyTopic] = []
    
    def add_topic(self, name: str, hours: int):
        self.topics.append(StudyTopic(name, hours))
    
    def log_study_session(self, topic_name: str, hours: float):
        for topic in self.topics:
            if topic.name == topic_name:
                topic.completed_hours += hours
                break
    
    def get_progress_report(self) -> dict:
        total_hours = sum(t.hours_required for t in self.topics)
        completed_hours = sum(t.completed_hours for t in self.topics)
        
        days_until_exam = (self.exam_date - datetime.now()).days
        hours_per_day = (total_hours - completed_hours) / max(days_until_exam, 1)
        
        return {
            'certification': self.cert_name,
            'overall_progress': (completed_hours / total_hours) * 100,
            'total_hours': total_hours,
            'completed_hours': completed_hours,
            'remaining_hours': total_hours - completed_hours,
            'days_until_exam': days_until_exam,
            'recommended_hours_per_day': hours_per_day,
            'topics': [
                {
                    'name': t.name,
                    'progress': t.progress_percentage,
                    'remaining': t.hours_required - t.completed_hours
                }
                for t in self.topics
            ]
        }

# AWS Cloud Practitioner study plan
study_plan = CertificationStudyPlan(
    'AWS Certified Cloud Practitioner',
    datetime.now() + timedelta(days=30)
)

study_plan.add_topic('Cloud Concepts', 10)
study_plan.add_topic('AWS Global Infrastructure', 5)
study_plan.add_topic('Security and Compliance', 12)
study_plan.add_topic('Core Services (EC2, S3, RDS)', 15)
study_plan.add_topic('Billing and Pricing', 8)
study_plan.add_topic('Practice Exams', 10)

# Log study sessions
study_plan.log_study_session('Cloud Concepts', 2)
study_plan.log_study_session('AWS Global Infrastructure', 1.5)

report = study_plan.get_progress_report()
print(f"Overall Progress: {report['overall_progress']:.1f}%")
print(f"Study {report['recommended_hours_per_day']:.1f} hours/day")
```

### Associate Level

**AWS Certified Solutions Architect - Associate**

- **Target**: Architects, developers
- **Prerequisites**: Cloud Practitioner recommended
- **Duration**: 130 minutes
- **Cost**: $150
- **Topics**:
  - Design resilient architectures (30%)
  - Design high-performing architectures (28%)
  - Design secure applications (24%)
  - Design cost-optimized architectures (18%)

**Key Study Areas**:
```yaml
# Architecture Patterns to Master
resilient_architectures:
  - Multi-AZ deployments
  - Auto Scaling groups
  - Elastic Load Balancing
  - RDS Multi-AZ and read replicas
  - S3 versioning and lifecycle policies
  - CloudFront distributions
  - Route 53 health checks

high_performance:
  - ElastiCache (Redis/Memcached)
  - DynamoDB with DAX
  - EBS optimization
  - Enhanced networking
  - CloudFront edge locations
  - Lambda@Edge

security:
  - IAM policies and roles
  - Security groups and NACLs
  - KMS encryption
  - CloudTrail logging
  - AWS Config
  - GuardDuty
  - WAF and Shield

cost_optimization:
  - Reserved Instances
  - Savings Plans
  - Spot Instances
  - S3 storage classes
  - Data transfer optimization
  - AWS Cost Explorer
```

**AWS Certified Developer - Associate**

- **Focus**: Application development on AWS
- **Key topics**: Lambda, API Gateway, DynamoDB, CodePipeline, CloudFormation

**AWS Certified SysOps Administrator - Associate**

- **Focus**: System operations and deployment
- **Key topics**: Monitoring, logging, automation, high availability

### Professional Level

**AWS Certified Solutions Architect - Professional**

- **Prerequisites**: Solutions Architect Associate
- **Duration**: 180 minutes
- **Cost**: $300
- **Difficulty**: Advanced
- **Topics**:
  - Design for organizational complexity (26%)
  - Design for new solutions (29%)
  - Continuous improvement (25%)
  - Accelerate workload migration (20%)

**AWS Certified DevOps Engineer - Professional**

- **Focus**: Advanced CI/CD, IaC, monitoring
- **Key topics**: Blue/green deployments, canary releases, infrastructure automation

### Specialty Certifications

1. **AWS Certified Security - Specialty**
2. **AWS Certified Machine Learning - Specialty**
3. **AWS Certified Database - Specialty**
4. **AWS Certified Advanced Networking - Specialty**
5. **AWS Certified Data Analytics - Specialty**

### Azure Certifications

### Fundamentals

**Azure Fundamentals (AZ-900)**

- **Target**: Entry-level
- **Cost**: $99
- **Topics**:
  - Cloud concepts (20-25%)
  - Core Azure services (15-20%)
  - Security, privacy, compliance (30-35%)
  - Pricing and support (20-25%)

### Role-Based Certifications

**Azure Administrator Associate (AZ-104)**

```python
# az104_exam_topics.py
exam_topics = {
    'manage_azure_identities_and_governance': {
        'weight': '15-20%',
        'skills': [
            'Manage Azure AD objects',
            'Manage role-based access control (RBAC)',
            'Manage subscriptions and governance',
            'Manage Azure resources'
        ]
    },
    'implement_and_manage_storage': {
        'weight': '15-20%',
        'skills': [
            'Configure storage accounts',
            'Manage data in Azure Storage',
            'Configure Azure Files and Azure Blob Storage'
        ]
    },
    'deploy_and_manage_compute_resources': {
        'weight': '20-25%',
        'skills': [
            'Configure VMs',
            'Create and configure containers',
            'Create and configure Azure App Service'
        ]
    },
    'configure_and_manage_virtual_networking': {
        'weight': '25-30%',
        'skills': [
            'Implement and manage virtual networking',
            'Configure name resolution',
            'Secure access to virtual networks',
            'Configure load balancing'
        ]
    },
    'monitor_and_maintain_azure_resources': {
        'weight': '10-15%',
        'skills': [
            'Monitor resources using Azure Monitor',
            'Implement backup and recovery'
        ]
    }
}

def generate_study_checklist():
    """Generate study checklist from exam topics"""
    for domain, details in exam_topics.items():
        print(f"\n{domain.upper()} ({details['weight']})")
        for skill in details['skills']:
            print(f"  ☐ {skill}")

generate_study_checklist()
```

**Azure Developer Associate (AZ-204)**

- **Focus**: Cloud application development
- **Key topics**: Azure Functions, App Services, Cosmos DB, Azure Storage

**Azure Security Engineer Associate (AZ-500)**

- **Focus**: Security implementation
- **Key topics**: Identity/access, platform protection, security operations

**Azure Solutions Architect Expert (AZ-305)**

- **Prerequisites**: AZ-104 or AZ-204
- **Focus**: Enterprise architecture
- **Topics**:
  - Design identity, governance, monitoring (25-30%)
  - Design data storage (25-30%)
  - Design business continuity (20-25%)
  - Design infrastructure (25-30%)

### Google Cloud Certifications

### Foundational

**Cloud Digital Leader**

- **Target**: Business professionals
- **Focus**: Cloud transformation, business value

### Associate

**Associate Cloud Engineer**

```yaml
# Skills Measured:
setting_up_cloud_environment:
  - Understanding cloud console and Cloud Shell
  - Setting up billing
  - Installing Cloud SDK
  - Managing projects

planning_and_configuring:
  - Planning and estimating GCP product usage
  - Pricing calculator
  - Planning and configuring compute resources
  - Planning and configuring data storage
  - Planning and configuring network resources

deploying_and_implementing:
  - Deploying Compute Engine resources
  - Deploying Google Kubernetes Engine
  - Deploying Cloud Run and Cloud Functions
  - Deploying data solutions
  - Deploying networking resources
  - Cloud Deployment Manager and Terraform

ensuring_operations:
  - Managing Compute Engine resources
  - Managing Google Kubernetes Engine
  - Managing Cloud Run resources
  - Managing storage and database solutions

configuring_access_and_security:
  - Managing IAM
  - Service accounts
  - Viewing audit logs
```

### Professional

**Professional Cloud Architect**

- **Difficulty**: Advanced
- **Duration**: 120 minutes
- **Cost**: $200
- **Focus**: Enterprise-scale architectures

**Professional Data Engineer**

- **Focus**: Data processing systems, ML pipelines
- **Key topics**: BigQuery, Dataflow, DataProc, Pub/Sub

**Professional Cloud Developer**

- **Focus**: Application development
- **Key topics**: Cloud Run, App Engine, Cloud Functions

**Professional Cloud DevOps Engineer**

- **Focus**: SRE principles, CI/CD
- **Key topics**: GKE, Cloud Build, Monitoring

**Professional Cloud Security Engineer**

- **Focus**: Security best practices
- **Key topics**: IAM, VPC Service Controls, Cloud KMS

### Study Strategies and Resources

### Effective Study Plan

```python
# certification_prep.py
from enum import Enum
from typing import List

class StudyResource(Enum):
    OFFICIAL_DOCS = "official_documentation"
    ONLINE_COURSES = "online_courses"
    PRACTICE_EXAMS = "practice_exams"
    HANDS_ON_LABS = "hands_on_labs"
    COMMUNITY = "community_forums"
    BOOKS = "study_books"

class StudyPhase:
    def __init__(self, name: str, weeks: int, resources: List[StudyResource]):
        self.name = name
        self.weeks = weeks
        self.resources = resources

class CertificationPreparation:
    def __init__(self, certification: str):
        self.certification = certification
        self.phases: List[StudyPhase] = []
    
    def create_study_roadmap(self):
        """Create comprehensive study roadmap"""
        
        # Phase 1: Foundation
        self.phases.append(StudyPhase(
            "Foundation",
            2,
            [StudyResource.OFFICIAL_DOCS, StudyResource.ONLINE_COURSES]
        ))
        
        # Phase 2: Deep Dive
        self.phases.append(StudyPhase(
            "Deep Dive",
            4,
            [StudyResource.ONLINE_COURSES, StudyResource.HANDS_ON_LABS, 
             StudyResource.OFFICIAL_DOCS]
        ))
        
        # Phase 3: Practice
        self.phases.append(StudyPhase(
            "Practice",
            2,
            [StudyResource.PRACTICE_EXAMS, StudyResource.HANDS_ON_LABS]
        ))
        
        # Phase 4: Review
        self.phases.append(StudyPhase(
            "Review",
            1,
            [StudyResource.PRACTICE_EXAMS, StudyResource.COMMUNITY]
        ))
        
        return self.phases
    
    def print_roadmap(self):
        """Print study roadmap"""
        print(f"\n{self.certification} Study Roadmap")
        print("=" * 60)
        
        total_weeks = 0
        for phase in self.phases:
            total_weeks += phase.weeks
            print(f"\n{phase.name} ({phase.weeks} weeks)")
            print("-" * 40)
            for resource in phase.resources:
                print(f"  • {resource.value.replace('_', ' ').title()}")
        
        print(f"\nTotal Duration: {total_weeks} weeks")

# Example usage
prep = CertificationPreparation("AWS Solutions Architect Associate")
prep.create_study_roadmap()
prep.print_roadmap()
```

### Recommended Resources

**AWS**:
- AWS Training and Certification portal
- A Cloud Guru / Pluralsight
- Tutorials Dojo practice exams
- AWS Whitepapers (Well-Architected Framework)
- AWS re:Invent videos

**Azure**:
- Microsoft Learn (free)
- Pluralsight Azure paths
- MeasureUp practice exams
- Azure documentation
- Azure Friday videos

**Google Cloud**:
- Google Cloud Skills Boost (Qwiklabs)
- Coursera GCP specializations
- Official GCP documentation
- Google Cloud Next videos

### Hands-On Practice

```bash
#!/bin/bash
# practice_lab_setup.sh

# AWS Practice Lab
setup_aws_lab() {
    # Create VPC
    aws ec2 create-vpc --cidr-block 10.0.0.0/16
    
    # Create subnets
    aws ec2 create-subnet --vpc-id vpc-xxx --cidr-block 10.0.1.0/24
    
    # Create and configure EC2 instances
    aws ec2 run-instances --image-id ami-xxx --instance-type t2.micro
    
    # Set up Auto Scaling
    aws autoscaling create-auto-scaling-group \
        --auto-scaling-group-name my-asg \
        --min-size 2 --max-size 5
}

# Azure Practice Lab
setup_azure_lab() {
    # Create resource group
    az group create --name practice-rg --location eastus
    
    # Create VNet
    az network vnet create \
        --resource-group practice-rg \
        --name practice-vnet \
        --address-prefix 10.0.0.0/16
    
    # Create VMs
    az vm create \
        --resource-group practice-rg \
        --name practice-vm \
        --image UbuntuLTS
}

# GCP Practice Lab
setup_gcp_lab() {
    # Create VPC
    gcloud compute networks create practice-vpc --subnet-mode=custom
    
    # Create subnet
    gcloud compute networks subnets create practice-subnet \
        --network=practice-vpc \
        --region=us-central1 \
        --range=10.0.1.0/24
    
    # Create instances
    gcloud compute instances create practice-vm \
        --zone=us-central1-a \
        --machine-type=e2-micro
}

# Cleanup function
cleanup_labs() {
    echo "Cleaning up practice resources..."
    # Add cleanup commands to avoid costs
}
```

### Career Paths

### Cloud Solutions Architect

**Path**:
1. Cloud Practitioner / Fundamentals
2. Associate Solutions Architect
3. Professional Solutions Architect
4. Specialty certifications (Security, Networking)

**Skills**:
- Architecture design patterns
- Multi-cloud strategies
- Cost optimization
- Security best practices
- Migration strategies

**Average Salary**: $120,000 - $180,000

### Cloud DevOps Engineer

**Path**:
1. SysOps / Developer Associate
2. DevOps Professional
3. Specialty (Security, Networking)

**Skills**:
- CI/CD pipelines
- Infrastructure as Code
- Container orchestration
- Monitoring and observability
- Automation

**Average Salary**: $110,000 - $165,000

### Cloud Security Engineer

**Path**:
1. Security Fundamentals
2. Security Associate/Engineer
3. Security Specialty/Professional

**Skills**:
- Identity and access management
- Encryption and key management
- Compliance frameworks
- Security automation
- Incident response

**Average Salary**: $115,000 - $175,000

### Cloud Data Engineer

**Path**:
1. Data fundamentals
2. Data Engineer Associate
3. Data Engineer Professional

**Skills**:
- Data pipelines
- ETL processes
- Big Data technologies
- Data warehousing
- ML integration

**Average Salary**: $110,000 - $170,000

### Key Takeaways

1. **Certifications** validate skills and open career opportunities
2. **Hands-on practice** is essential for exam success
3. **Multiple paths** available based on career goals
4. **Continuous learning** required in cloud field
5. **Recertification** keeps skills current (typically every 2-3 years)

### Next Steps

- Choose certification aligned with career goals
- Create study plan with timeline
- Practice with hands-on labs
- Join cloud communities
- Apply knowledge in real projects

---

## Final Best Practices and Learning Resources

# Final Best Practices and Learning Resources

### Overview

This final lesson consolidates the best practices learned throughout the course and provides curated resources for continued learning. We'll cover architecture principles, security guidelines, operational excellence, and pathways for ongoing cloud education.

### Cloud Architecture Best Practices

### Well-Architected Framework Principles

```python
# well_architected_checklist.py
from dataclasses import dataclass
from typing import List, Dict
from enum import Enum

class Pillar(Enum):
    OPERATIONAL_EXCELLENCE = "operational_excellence"
    SECURITY = "security"
    RELIABILITY = "reliability"
    PERFORMANCE = "performance_efficiency"
    COST_OPTIMIZATION = "cost_optimization"
    SUSTAINABILITY = "sustainability"

@dataclass
class BestPractice:
    pillar: Pillar
    practice: str
    description: str
    implemented: bool = False

class ArchitectureReview:
    def __init__(self, project_name: str):
        self.project_name = project_name
        self.practices: List[BestPractice] = []
        self._initialize_practices()
    
    def _initialize_practices(self):
        """Initialize Well-Architected best practices"""
        
        # Operational Excellence
        self.practices.extend([
            BestPractice(
                Pillar.OPERATIONAL_EXCELLENCE,
                "Infrastructure as Code",
                "Use Terraform, CloudFormation, or ARM templates for all infrastructure"
            ),
            BestPractice(
                Pillar.OPERATIONAL_EXCELLENCE,
                "Automated Deployments",
                "Implement CI/CD pipelines with automated testing"
            ),
            BestPractice(
                Pillar.OPERATIONAL_EXCELLENCE,
                "Observability",
                "Implement comprehensive logging, metrics, and tracing"
            ),
            BestPractice(
                Pillar.OPERATIONAL_EXCELLENCE,
                "Runbooks and Playbooks",
                "Document operational procedures and incident response"
            )
        ])
        
        # Security
        self.practices.extend([
            BestPractice(
                Pillar.SECURITY,
                "Defense in Depth",
                "Implement multiple layers of security controls"
            ),
            BestPractice(
                Pillar.SECURITY,
                "Least Privilege Access",
                "Grant minimum permissions required for each role"
            ),
            BestPractice(
                Pillar.SECURITY,
                "Encryption Everywhere",
                "Encrypt data at rest and in transit"
            ),
            BestPractice(
                Pillar.SECURITY,
                "Security Monitoring",
                "Implement continuous security monitoring and alerting"
            ),
            BestPractice(
                Pillar.SECURITY,
                "Secrets Management",
                "Use vault services for secrets, never hardcode credentials"
            )
        ])
        
        # Reliability
        self.practices.extend([
            BestPractice(
                Pillar.RELIABILITY,
                "High Availability",
                "Deploy across multiple availability zones"
            ),
            BestPractice(
                Pillar.RELIABILITY,
                "Disaster Recovery",
                "Implement backup and disaster recovery procedures"
            ),
            BestPractice(
                Pillar.RELIABILITY,
                "Auto-Scaling",
                "Configure auto-scaling for compute resources"
            ),
            BestPractice(
                Pillar.RELIABILITY,
                "Circuit Breakers",
                "Implement circuit breakers for service dependencies"
            ),
            BestPractice(
                Pillar.RELIABILITY,
                "Chaos Engineering",
                "Practice failure scenarios with chaos engineering"
            )
        ])
        
        # Performance Efficiency
        self.practices.extend([
            BestPractice(
                Pillar.PERFORMANCE,
                "Right-Sizing",
                "Match resource sizes to workload requirements"
            ),
            BestPractice(
                Pillar.PERFORMANCE,
                "Caching Strategy",
                "Implement multi-layer caching (CDN, application, database)"
            ),
            BestPractice(
                Pillar.PERFORMANCE,
                "Content Delivery",
                "Use CDN for static assets and global distribution"
            ),
            BestPractice(
                Pillar.PERFORMANCE,
                "Database Optimization",
                "Optimize queries, use read replicas, implement connection pooling"
            )
        ])
        
        # Cost Optimization
        self.practices.extend([
            BestPractice(
                Pillar.COST_OPTIMIZATION,
                "Resource Tagging",
                "Tag all resources for cost allocation and tracking"
            ),
            BestPractice(
                Pillar.COST_OPTIMIZATION,
                "Reserved Capacity",
                "Use reserved instances or savings plans for steady workloads"
            ),
            BestPractice(
                Pillar.COST_OPTIMIZATION,
                "Auto-Shutoff",
                "Shut down non-production resources during off-hours"
            ),
            BestPractice(
                Pillar.COST_OPTIMIZATION,
                "Cost Monitoring",
                "Set up budgets and alerts for cost anomalies"
            )
        ])
        
        # Sustainability
        self.practices.extend([
            BestPractice(
                Pillar.SUSTAINABILITY,
                "Carbon-Aware Scheduling",
                "Schedule workloads during low carbon intensity periods"
            ),
            BestPractice(
                Pillar.SUSTAINABILITY,
                "Resource Efficiency",
                "Maximize resource utilization to reduce waste"
            ),
            BestPractice(
                Pillar.SUSTAINABILITY,
                "Renewable Regions",
                "Choose regions powered by renewable energy"
            )
        ])
    
    def mark_implemented(self, practice_name: str):
        """Mark a practice as implemented"""
        for practice in self.practices:
            if practice.practice == practice_name:
                practice.implemented = True
                break
    
    def generate_report(self) -> Dict:
        """Generate architecture review report"""
        by_pillar = {}
        
        for practice in self.practices:
            pillar_name = practice.pillar.value
            if pillar_name not in by_pillar:
                by_pillar[pillar_name] = {
                    'total': 0,
                    'implemented': 0,
                    'pending': []
                }
            
            by_pillar[pillar_name]['total'] += 1
            if practice.implemented:
                by_pillar[pillar_name]['implemented'] += 1
            else:
                by_pillar[pillar_name]['pending'].append(practice.practice)
        
        # Calculate scores
        for pillar in by_pillar.values():
            pillar['score'] = (pillar['implemented'] / pillar['total']) * 100
        
        overall_score = sum(p['implemented'] for p in by_pillar.values()) / len(self.practices) * 100
        
        return {
            'project': self.project_name,
            'overall_score': overall_score,
            'by_pillar': by_pillar
        }
    
    def print_report(self):
        """Print formatted report"""
        report = self.generate_report()
        
        print(f"\n{'='*60}")
        print(f"Architecture Review: {report['project']}")
        print(f"{'='*60}")
        print(f"\nOverall Score: {report['overall_score']:.1f}%\n")
        
        for pillar_name, data in report['by_pillar'].items():
            print(f"{pillar_name.replace('_', ' ').title()}")
            print(f"  Score: {data['score']:.1f}% ({data['implemented']}/{data['total']})")
            
            if data['pending']:
                print(f"  Pending:")
                for practice in data['pending']:
                    print(f"    ☐ {practice}")
            print()

# Usage
review = ArchitectureReview("E-Commerce Platform")

# Mark implemented practices
review.mark_implemented("Infrastructure as Code")
review.mark_implemented("Automated Deployments")
review.mark_implemented("Encryption Everywhere")
review.mark_implemented("High Availability")
review.mark_implemented("Resource Tagging")

review.print_report()
```

### Security Best Practices

### Security Checklist

```yaml
# security_checklist.yaml
identity_and_access:
  - ☐ Enable MFA for all users
  - ☐ Implement least privilege access
  - ☐ Use service accounts for applications
  - ☐ Rotate credentials regularly
  - ☐ Implement password policies
  - ☐ Use SSO where possible
  - ☐ Audit IAM policies quarterly

network_security:
  - ☐ Use VPCs/VNets to isolate resources
  - ☐ Implement security groups properly
  - ☐ Use private subnets for databases
  - ☐ Enable VPC flow logs
  - ☐ Use WAF for web applications
  - ☐ Implement DDoS protection
  - ☐ Use VPN or Direct Connect for hybrid

data_protection:
  - ☐ Encrypt data at rest
  - ☐ Encrypt data in transit (TLS/SSL)
  - ☐ Implement key rotation
  - ☐ Use managed encryption services
  - ☐ Classify data by sensitivity
  - ☐ Implement data loss prevention
  - ☐ Regular backup and recovery testing

compliance:
  - ☐ Understand regulatory requirements
  - ☐ Implement audit logging
  - ☐ Use compliance automation tools
  - ☐ Regular security assessments
  - ☐ Maintain security documentation
  - ☐ Incident response plan
  - ☐ Security training for team

monitoring:
  - ☐ Enable CloudTrail/Activity Log
  - ☐ Set up security alerts
  - ☐ Implement SIEM solution
  - ☐ Monitor for unusual activity
  - ☐ Vulnerability scanning
  - ☐ Penetration testing
  - ☐ Security dashboards
```

### Disaster Recovery Strategies

```python
# disaster_recovery.py
from enum import Enum
from dataclasses import dataclass

class DRStrategy(Enum):
    BACKUP_RESTORE = "backup_restore"
    PILOT_LIGHT = "pilot_light"
    WARM_STANDBY = "warm_standby"
    MULTI_SITE = "multi_site"

@dataclass
class DRRequirements:
    rto_hours: float  # Recovery Time Objective
    rpo_hours: float  # Recovery Point Objective
    cost_budget: str  # low, medium, high
    criticality: str  # low, medium, high

class DRPlanner:
    def recommend_strategy(self, requirements: DRRequirements) -> dict:
        """Recommend DR strategy based on requirements"""
        
        strategies = {
            DRStrategy.BACKUP_RESTORE: {
                'rto': 24,
                'rpo': 24,
                'cost': 'low',
                'description': 'Regular backups restored when needed',
                'use_case': 'Non-critical systems, cost-sensitive'
            },
            DRStrategy.PILOT_LIGHT: {
                'rto': 4,
                'rpo': 1,
                'cost': 'medium',
                'description': 'Minimal version running, scaled up when needed',
                'use_case': 'Important systems, moderate RTO'
            },
            DRStrategy.WARM_STANDBY: {
                'rto': 1,
                'rpo': 0.5,
                'cost': 'high',
                'description': 'Scaled-down version always running',
                'use_case': 'Business-critical, fast recovery needed'
            },
            DRStrategy.MULTI_SITE: {
                'rto': 0,
                'rpo': 0,
                'cost': 'very_high',
                'description': 'Full active-active deployment',
                'use_case': 'Mission-critical, zero downtime'
            }
        }
        
        # Select based on requirements
        if requirements.rto_hours <= 1 and requirements.criticality == 'high':
            return strategies[DRStrategy.MULTI_SITE]
        elif requirements.rto_hours <= 4:
            return strategies[DRStrategy.WARM_STANDBY]
        elif requirements.rto_hours <= 12:
            return strategies[DRStrategy.PILOT_LIGHT]
        else:
            return strategies[DRStrategy.BACKUP_RESTORE]

# Example
requirements = DRRequirements(
    rto_hours=2,
    rpo_hours=0.5,
    cost_budget='high',
    criticality='high'
)

planner = DRPlanner()
recommendation = planner.recommend_strategy(requirements)
print(f"Recommended: {recommendation['description']}")
```

### Learning Resources

### Official Documentation

```python
# resource_directory.py
from typing import List, Dict

class LearningResource:
    def __init__(self):
        self.resources = self._build_directory()
    
    def _build_directory(self) -> Dict[str, List[Dict]]:
        return {
            'aws': [
                {
                    'name': 'AWS Documentation',
                    'url': 'https://docs.aws.amazon.com',
                    'type': 'documentation'
                },
                {
                    'name': 'AWS Well-Architected Framework',
                    'url': 'https://aws.amazon.com/architecture/well-architected',
                    'type': 'whitepaper'
                },
                {
                    'name': 'AWS Training and Certification',
                    'url': 'https://aws.amazon.com/training',
                    'type': 'training'
                },
                {
                    'name': 'AWS re:Invent',
                    'url': 'https://reinvent.awsevents.com',
                    'type': 'conference'
                },
                {
                    'name': 'AWS Architecture Center',
                    'url': 'https://aws.amazon.com/architecture',
                    'type': 'reference'
                }
            ],
            'azure': [
                {
                    'name': 'Azure Documentation',
                    'url': 'https://docs.microsoft.com/azure',
                    'type': 'documentation'
                },
                {
                    'name': 'Microsoft Learn',
                    'url': 'https://learn.microsoft.com',
                    'type': 'training'
                },
                {
                    'name': 'Azure Architecture Center',
                    'url': 'https://docs.microsoft.com/azure/architecture',
                    'type': 'reference'
                },
                {
                    'name': 'Azure Friday',
                    'url': 'https://azure.microsoft.com/resources/videos/azure-friday',
                    'type': 'video'
                }
            ],
            'gcp': [
                {
                    'name': 'Google Cloud Documentation',
                    'url': 'https://cloud.google.com/docs',
                    'type': 'documentation'
                },
                {
                    'name': 'Google Cloud Skills Boost',
                    'url': 'https://www.cloudskillsboost.google',
                    'type': 'training'
                },
                {
                    'name': 'Google Cloud Architecture Framework',
                    'url': 'https://cloud.google.com/architecture/framework',
                    'type': 'reference'
                },
                {
                    'name': 'Google Cloud Next',
                    'url': 'https://cloud.withgoogle.com/next',
                    'type': 'conference'
                }
            ],
            'general': [
                {
                    'name': 'Cloud Native Computing Foundation',
                    'url': 'https://www.cncf.io',
                    'type': 'organization'
                },
                {
                    'name': 'Kubernetes Documentation',
                    'url': 'https://kubernetes.io/docs',
                    'type': 'documentation'
                },
                {
                    'name': 'Terraform Documentation',
                    'url': 'https://www.terraform.io/docs',
                    'type': 'documentation'
                },
                {
                    'name': 'DevOps Roadmap',
                    'url': 'https://roadmap.sh/devops',
                    'type': 'learning_path'
                }
            ],
            'communities': [
                {
                    'name': 'Reddit r/aws',
                    'url': 'https://reddit.com/r/aws',
                    'type': 'community'
                },
                {
                    'name': 'Reddit r/AZURE',
                    'url': 'https://reddit.com/r/AZURE',
                    'type': 'community'
                },
                {
                    'name': 'Stack Overflow',
                    'url': 'https://stackoverflow.com',
                    'type': 'qa'
                },
                {
                    'name': 'Dev.to',
                    'url': 'https://dev.to',
                    'type': 'blog'
                },
                {
                    'name': 'Hacker News',
                    'url': 'https://news.ycombinator.com',
                    'type': 'news'
                }
            ],
            'books': [
                {
                    'name': 'Designing Data-Intensive Applications',
                    'author': 'Martin Kleppmann',
                    'type': 'book'
                },
                {
                    'name': 'Site Reliability Engineering',
                    'author': 'Google',
                    'type': 'book'
                },
                {
                    'name': 'The Phoenix Project',
                    'author': 'Gene Kim',
                    'type': 'book'
                },
                {
                    'name': 'Cloud Native DevOps with Kubernetes',
                    'author': 'John Arundel, Justin Domingus',
                    'type': 'book'
                }
            ]
        }
    
    def get_resources(self, category: str = None) -> List[Dict]:
        """Get resources by category"""
        if category:
            return self.resources.get(category, [])
        return self.resources
    
    def print_directory(self):
        """Print formatted resource directory"""
        print("\n" + "="*60)
        print("CLOUD COMPUTING LEARNING RESOURCES")
        print("="*60)
        
        for category, items in self.resources.items():
            print(f"\n{category.upper()}")
            print("-"*60)
            for item in items:
                name = item.get('name', item.get('author', 'Unknown'))
                print(f"  • {name}")
                if 'url' in item:
                    print(f"    {item['url']}")

# Usage
resources = LearningResource()
resources.print_directory()
```

### Hands-On Practice Platforms

```markdown
### Practice Environments

### AWS
- **AWS Free Tier**: 12 months free access to various services
- **AWS Educate**: Free resources for students
- **Katacoda**: Interactive AWS scenarios
- **A Cloud Guru**: Hands-on labs and sandboxes

### Azure
- **Azure Free Account**: $200 credit for 30 days
- **Microsoft Learn Sandbox**: Free temporary environments
- **Azure DevOps Labs**: Practice DevOps scenarios
- **Pluralsight Labs**: Interactive Azure exercises

### Google Cloud
- **GCP Free Tier**: $300 credit for 90 days
- **Qwiklabs**: Hands-on GCP labs
- **Coursera GCP Labs**: Project-based learning
- **Google Cloud Skills Boost**: Gamified learning

### Multi-Cloud
- **KodeKloud**: Multi-cloud practice labs
- **Linux Academy**: Comprehensive cloud training
- **Cloud Academy**: Hands-on labs across providers
- **Terraform**: Free practice with infrastructure as code
```

### Continuous Learning Path

```python
# learning_roadmap.py
from typing import List
from dataclasses import dataclass

@dataclass
class LearningMilestone:
    title: str
    duration_weeks: int
    skills: List[str]
    certifications: List[str]

class CloudLearningPath:
    def __init__(self, role: str):
        self.role = role
        self.milestones = self._create_roadmap()
    
    def _create_roadmap(self) -> List[LearningMilestone]:
        if self.role == "Solutions Architect":
            return [
                LearningMilestone(
                    "Foundation",
                    4,
                    ["Cloud fundamentals", "Networking basics", "Linux basics"],
                    ["AWS Cloud Practitioner", "Azure Fundamentals"]
                ),
                LearningMilestone(
                    "Core Services",
                    8,
                    ["Compute", "Storage", "Databases", "Networking", "Security"],
                    ["AWS Solutions Architect Associate", "Azure Administrator"]
                ),
                LearningMilestone(
                    "Advanced Architecture",
                    12,
                    ["Microservices", "Serverless", "Containers", "High availability"],
                    ["AWS Solutions Architect Professional", "Azure Solutions Architect"]
                ),
                LearningMilestone(
                    "Specialization",
                    8,
                    ["Security", "Data", "ML", "Networking"],
                    ["Specialty certifications"]
                )
            ]
        
        elif self.role == "DevOps Engineer":
            return [
                LearningMilestone(
                    "Foundation",
                    4,
                    ["Linux", "Scripting", "Git", "Cloud basics"],
                    ["AWS Cloud Practitioner"]
                ),
                LearningMilestone(
                    "CI/CD and IaC",
                    8,
                    ["Jenkins", "GitLab CI", "Terraform", "Ansible"],
                    ["AWS SysOps Administrator"]
                ),
                LearningMilestone(
                    "Containers and Orchestration",
                    10,
                    ["Docker", "Kubernetes", "Helm", "Service mesh"],
                    ["CKA", "AWS DevOps Professional"]
                ),
                LearningMilestone(
                    "Observability and SRE",
                    8,
                    ["Monitoring", "Logging", "Tracing", "SLO/SLI"],
                    ["Professional DevOps certifications"]
                )
            ]
        
        return []
    
    def print_roadmap(self):
        """Print learning roadmap"""
        print(f"\n{self.role} Learning Path")
        print("="*60)
        
        total_weeks = 0
        for i, milestone in enumerate(self.milestones, 1):
            total_weeks += milestone.duration_weeks
            
            print(f"\n{i}. {milestone.title} ({milestone.duration_weeks} weeks)")
            print("-"*40)
            
            print("Skills:")
            for skill in milestone.skills:
                print(f"  • {skill}")
            
            print("\nTarget Certifications:")
            for cert in milestone.certifications:
                print(f"  ☐ {cert}")
        
        print(f"\n{'='*60}")
        print(f"Total Duration: {total_weeks} weeks (~{total_weeks/4:.0f} months)")

# Usage
architect_path = CloudLearningPath("Solutions Architect")
architect_path.print_roadmap()

print("\n" + "="*60 + "\n")

devops_path = CloudLearningPath("DevOps Engineer")
devops_path.print_roadmap()
```

### Final Thoughts

### Key Principles to Remember

1. **Always Learning**: Cloud technology evolves rapidly - commit to continuous learning
2. **Hands-On Practice**: Theory is important, but practice builds expertise
3. **Start Small**: Begin with simple projects, gradually increase complexity
4. **Community Engagement**: Join communities, ask questions, share knowledge
5. **Security First**: Never compromise on security, even in development
6. **Cost Awareness**: Always consider the financial impact of design decisions
7. **Documentation**: Document your architectures, decisions, and procedures
8. **Experimentation**: Use free tiers to experiment with new services
9. **Certifications**: Validate your skills with relevant certifications
10. **Give Back**: Help others learn as you progress

### Next Steps

```markdown
### Your Next 30 Days

### Week 1: Foundation Review
- [ ] Review course materials
- [ ] Complete hands-on labs
- [ ] Join cloud communities
- [ ] Set up practice environment

### Week 2: Specialization
- [ ] Choose specialization path
- [ ] Research certifications
- [ ] Create study plan
- [ ] Build sample project

### Week 3: Deep Dive
- [ ] Study chosen specialization
- [ ] Complete practice exams
- [ ] Contribute to open source
- [ ] Write technical blog post

### Week 4: Application
- [ ] Build production-ready project
- [ ] Document architecture
- [ ] Share on GitHub
- [ ] Schedule certification exam
```

### Conclusion

You've completed a comprehensive journey through cloud computing, from fundamental concepts to advanced architectures. Remember:

- **Cloud is a Journey**: There's always more to learn
- **Practice Makes Perfect**: Build, break, rebuild
- **Community Matters**: Learn from and with others
- **Stay Curious**: Explore new services and technologies
- **Apply Knowledge**: Use what you've learned in real projects

**Congratulations on completing this course! Now go build amazing things in the cloud! ☁️🚀**

For questions, discussions, or to share your cloud journey, connect with the community and keep learning!

---

*"The only way to learn a new programming language is by writing programs in it." - Dennis Ritchie*

*This principle applies to cloud computing too - the only way to truly master cloud is by building in it.*

---

## Cloud Computing - Course Summary and Next Steps

### Course Recap

Congratulations on completing this comprehensive Cloud Computing course!

### What You've Learned

**Foundations** (Introduction):
- Cloud computing definitions and history
- NIST essential characteristics
- Benefits and challenges
- Cloud architecture fundamentals
- Migration strategies
- Cloud economics

**Service Models** (Cloud Service Models):
- IaaS, PaaS, SaaS fundamentals
- Emerging models (Fa AS, CaaS, BaaS)
- Service model comparisons
- Pricing and vendor considerations
- Migration patterns

**Deployment Models** (Cloud Deployment Models):
- Public, Private, Hybrid, Multi-Cloud
- Decision frameworks
- Architecture patterns
- Cost comparisons
- Security considerations
- Migration strategies
- Real-world examples
- Future trends

**Virtualization** (Virtualization):
- Virtualization fundamentals
- Hypervisors (Type 1 & 2)
- Virtual machines
- Container technology
- Docker platform
- Kubernetes orchestration
- Container networking and storage
- Cloud-native patterns

**Storage** (Cloud Storage):
- Storage fundamentals
- Object, block, and file storage
- Cloud provider storage services
- Database storage options
- Backup and DR strategies
- CDN and content delivery
- Cost and performance optimization

**Security** (Cloud Security):
- Security fundamentals
- Shared responsibility model
- IAM and access control
- Network security
- Encryption and key management
- Compliance and governance
- Threat detection
- Container security
- Zero Trust architecture

**Cloud Providers** (Cloud Providers):
- AWS, Azure, GCP overviews
- Core services comparison
- Provider-specific features
- Pricing models
- Certification paths
- Multi-cloud strategies

**Advanced Topics** (Advanced Topics):
- Serverless computing
- FaaS platforms (Lambda, Functions, Cloud Functions)
- Edge computing
- IoT integration
- AI/ML services
- DevOps and CI/CD
- Infrastructure as Code
- Observability
- FinOps
- Emerging trends

### Key Takeaways

### Technical Skills

**Design and Architecture**:
- Choose appropriate deployment models
- Select right cloud services
- Design for scalability and resilience
- Implement security best practices
- Optimize for cost and performance

**Implementation**:
- Deploy applications to cloud
- Use containers and orchestration
- Implement infrastructure as code
- Set up monitoring and logging
- Configure networking and security

**Operations**:
- Manage cloud resources
- Monitor and troubleshoot
- Optimize costs
- Ensure security and compliance
- Implement DR and backup strategies

### Business Understanding

**Cloud Economics**:
- TCO analysis
- Cost optimization strategies
- ROI calculation
- FinOps principles

**Strategic Decisions**:
- Build vs buy vs cloud
- Provider selection
- Migration strategies
- Governance and compliance

### Cloud Computing Principles (Summary)

### Core Principles

**On-Demand Self-Service**:
- Provision resources without human intervention
- Automation and APIs
- Developer empowerment

**Broad Network Access**:
- Available over the network
- Access from any device
- Global reach

**Resource Pooling**:
- Multi-tenant model
- Dynamic assignment
- Location independence

**Rapid Elasticity**:
- Scale quickly up or down
- Auto-scaling
- Pay for what you use

**Measured Service**:
- Metering and monitoring
- Optimize resource use
- Transparency

### Best Practices Across All Topics

**Design for Failure**:
- Expect components to fail
- Build resilience
- Redundancy and failover
- Circuit breakers

**Automate Everything**:
- Infrastructure as Code
- CI/CD pipelines
- Auto-scaling
- Self-healing

**Implement Security by Design**:
- Security from the start
- Least privilege
- Defense in depth
- Zero trust

**Optimize Costs Continuously**:
- Right-sizing
- Use appropriate services
- Eliminate waste
- Regular reviews

**Monitor and Observe**:
- Comprehensive monitoring
- Logging and tracing
- Alerting
- Continuous improvement

### Next Steps in Your Learning Journey

### Immediate Next Steps

**1. Hands-On Practice**:
- Create free tier accounts (AWS, Azure, GCP)
- Follow along with tutorials
- Build sample projects
- Experiment in sandbox environments

**2. Certifications**:

**Entry Level**:
- AWS Certified Cloud Practitioner
- Microsoft Azure Fundamentals (AZ-900)
- Google Cloud Digital Leader

**Associate Level**:
- AWS Solutions Architect Associate
- Azure Administrator Associate (AZ-104)
- Google Cloud Associate Engineer

**3. Specialize**:

Choose focus areas based on interest:
- **Architecture**: Solution design, enterprise architecture
- **Development**: Cloud-native development, serverless
- **Security**: Cloud security specialist
- **Data**: Big data, ML/AI in cloud
- **DevOps**: CI/CD, SRE, automation
- **FinOps**: Cloud cost management

### Deeper Learning

**Advanced Certifications**:
- AWS Solutions Architect Professional
- Azure Solutions Architect Expert
- GCP Professional Cloud Architect
- Specialty certifications

**Advanced Topics**:
- Service Mesh (Istio, Linkerd)
- Advanced Kubernetes (operators, custom controllers)
- Chaos Engineering
- GitOps
- Platform Engineering

**Stay Current**:
- Follow cloud provider blogs
- Join communities (Reddit, Discord, Forums)
- Attend conferences (re:Invent, Azure Ignite, Cloud Next)
- Read whitepapers and case studies
- Practice continuous learning

### Build Real Projects

**Personal Projects**:
- Deploy your own applications
- Create multi-tier architectures
- Implement CI/CD pipelines
- Build serverless applications

**Contribute to Open Source**:
- Cloud-native projects
- Kubernetes ecosystem
- Infrastructure tools
- Documentation

**Professional Growth**:
- Apply cloud skills at work
- Lead cloud initiatives
- Mentor others
- Share knowledge (blog, speak)

### Career Paths in Cloud Computing

**Cloud Architect**: Design cloud solutions

**Cloud Engineer**: Implement and manage cloud infrastructure

**DevOps/SRE Engineer**: Automation and reliability

**Cloud Security Engineer**: Secure cloud environments

**Cloud Developer**: Build cloud-native applications

**Data Engineer**: Big data and analytics in cloud

**FinOps Practitioner**: Cloud cost optimization

**Cloud Consultant**: Help organizations adopt cloud

### Final Thoughts

**Cloud computing is transforming how we build and run software**. The skills you've learned in this course provide a strong foundation.

**The cloud landscape evolves rapidly**:
- New services constantly released
- Best practices evolve
- Technology advances
- Stay curious and keep learning

**Success in cloud requires**:
- Technical skills (what you've learned)
- Hands-on practice (what you'll do)
- Continuous learning (stay current)
- Business understanding (why vs what)

**You're now equipped to**:
- Design cloud solutions
- Deploy applications to cloud
- Optimize for cost and performance
- Ensure security and compliance
- Make informed cloud decisions

### Thank You!

Thank you for completing this Cloud Computing course! 

Your journey in cloud computing has just begun. Keep learning, practicing, and building. The sky (or should we say, the cloud) is the limit!

Good luck with your cloud computing career! 🚀☁️
