from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Booking
import json

def index(request):
    return render(request,'index.html')
@csrf_exempt
def book_slot(request):

    if request.method == "POST":
        data = json.loads(request.body)

        Booking.objects.create(
            name=data['name'],
            email=data['email'],
            slot_time=data['slot_time']
        )

        return JsonResponse({"message":"Slot Booked Successfully"})

def bookings(request):

    data=list(Booking.objects.values())
    return JsonResponse(data,safe=False)
