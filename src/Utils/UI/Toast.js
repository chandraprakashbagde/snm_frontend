import Swal from "sweetalert2";



const SwalInstance = Swal.mixin({

  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
});

// icons: success, error, warning, info
const Toast = (icon, title) => {
    SwalInstance.fire({
        icon: icon,
        title: title,
    });
}


export default Toast;