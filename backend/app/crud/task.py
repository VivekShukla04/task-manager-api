from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate
from typing import Optional


def create_task(db: Session, task_data: TaskCreate, owner_id: int) -> Task:
    task = Task(
        title=task_data.title,
        description=task_data.description or "",
        priority=task_data.priority or "medium",
        owner_id=owner_id,
    )
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


def get_task(db: Session, task_id: int, owner_id: Optional[int] = None) -> Task:
    query = db.query(Task).filter(Task.id == task_id)
    if owner_id is not None:
        query = query.filter(Task.owner_id == owner_id)
    return query.first()


def get_tasks(
    db: Session,
    owner_id: Optional[int] = None,
    skip: int = 0,
    limit: int = 100,
    completed: Optional[bool] = None,
    priority: Optional[str] = None,
) -> tuple[list[Task], int]:
    query = db.query(Task)
    if owner_id is not None:
        query = query.filter(Task.owner_id == owner_id)
    if completed is not None:
        query = query.filter(Task.completed == completed)
    if priority:
        query = query.filter(Task.priority == priority)
    total = query.count()
    tasks = query.order_by(Task.created_at.desc()).offset(skip).limit(limit).all()
    return tasks, total


def update_task(db: Session, task_id: int, task_data: TaskUpdate, owner_id: Optional[int] = None) -> Task:
    task = get_task(db, task_id, owner_id)
    if not task:
        return None
    update_data = task_data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(task, key, value)
    db.commit()
    db.refresh(task)
    return task


def delete_task(db: Session, task_id: int, owner_id: Optional[int] = None) -> bool:
    task = get_task(db, task_id, owner_id)
    if not task:
        return False
    db.delete(task)
    db.commit()
    return True
