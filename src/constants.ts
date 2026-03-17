export interface TerraformFile {
  name: string;
  content: string;
  description: string;
}

export const terraformCode: TerraformFile[] = [
  {
    name: "provider.tf",
    description: "Configures the AWS provider and required version.",
    content: `terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}`
  },
  {
    name: "variables.tf",
    description: "Defines input variables for the infrastructure.",
    content: `variable "aws_region" {
  description = "AWS region to deploy resources"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Name of the project"
  type        = string
  default     = "sneaker-drop"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "production"
}`
  },
  {
    name: "vpc.tf",
    description: "Sets up a highly available VPC with public and private subnets.",
    content: `module "vpc" {
  source = "terraform-aws-modules/vpc/aws"

  name = "\${var.project_name}-vpc"
  cidr = "10.0.0.0/16"

  azs             = ["us-east-1a", "us-east-1b", "us-east-1c"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24", "10.0.103.0/24"]

  enable_nat_gateway = true
  single_nat_gateway = false # High availability for production
  
  tags = {
    Environment = var.environment
    Project     = var.project_name
  }
}`
  },
  {
    name: "ecs.tf",
    description: "Configures ECS Fargate with Auto Scaling to handle 50k users/min.",
    content: `resource "aws_ecs_cluster" "main" {
  name = "\${var.project_name}-cluster"
}

resource "aws_ecs_service" "api" {
  name            = "api-service"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.api.arn
  desired_count   = 10 # Baseline
  launch_type     = "FARGATE"

  network_configuration {
    subnets         = module.vpc.private_subnets
    security_groups = [aws_security_group.ecs_tasks.id]
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.api.arn
    container_name   = "api"
    container_port   = 8080
  }
}

# Auto Scaling Policy for the Spike
resource "aws_appautoscaling_target" "ecs_target" {
  max_capacity       = 200 # Scale up to 200 tasks for 50k users/min
  min_capacity       = 10
  resource_id        = "service/\${aws_ecs_cluster.main.name}/\${aws_ecs_service.api.name}"
  scalable_dimension = "ecs:service:DesiredCount"
  service_namespace  = "ecs"
}

resource "aws_appautoscaling_policy" "ecs_policy_cpu" {
  name               = "cpu-autoscaling"
  policy_type        = "TargetTrackingScaling"
  resource_id        = aws_appautoscaling_target.ecs_target.resource_id
  scalable_dimension = aws_appautoscaling_target.ecs_target.scalable_dimension
  service_namespace  = aws_appautoscaling_target.ecs_target.service_namespace

  target_tracking_scaling_policy_configuration {
    predefined_metric_specification {
      predefined_metric_type = "ECSServiceAverageCPUUtilization"
    }
    target_value = 60.0
  }
}`
  },
  {
    name: "database.tf",
    description: "Aurora Serverless v2 for automatic database scaling.",
    content: `resource "aws_rds_cluster" "db" {
  cluster_identifier      = "\${var.project_name}-db"
  engine                  = "aurora-postgresql"
  engine_mode             = "provisioned"
  engine_version          = "13.6"
  database_name           = "sneakers"
  master_username         = "admin"
  master_password         = "securepassword123" # Use Secrets Manager in real life
  skip_final_snapshot     = true
  vpc_security_group_ids  = [aws_security_group.db.id]
  db_subnet_group_name    = aws_db_subnet_group.main.name

  serverlessv2_scaling_configuration {
    max_capacity = 64.0 # Scale up to 64 ACUs
    min_capacity = 0.5
  }
}

resource "aws_rds_cluster_instance" "db_instance" {
  cluster_identifier = aws_rds_cluster.db.id
  instance_class     = "db.serverless"
  engine             = aws_rds_cluster.db.engine
  engine_version     = aws_rds_cluster.db.engine_version
}`
  },
  {
    name: "cloudfront.tf",
    description: "CloudFront CDN for edge caching of the frontend.",
    content: `resource "aws_cloudfront_distribution" "frontend" {
  origin {
    domain_name = aws_s3_bucket.frontend.bucket_regional_domain_name
    origin_id   = "S3-Frontend"

    s3_origin_config {
      origin_access_identity = aws_cloudfront_origin_access_identity.main.cloudfront_access_identity_path
    }
  }

  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"

  default_cache_behavior {
    allowed_methods  = ["GET", "HEAD"]
    cached_methods   = ["GET", "HEAD"]
    target_origin_id = "S3-Frontend"

    forwarded_values {
      query_string = false
      cookies {
        forward = "none"
      }
    }

    viewer_protocol_policy = "redirect-to-https"
    min_ttl                = 0
    default_ttl            = 3600
    max_ttl                = 86400
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }
}`
  }
];
