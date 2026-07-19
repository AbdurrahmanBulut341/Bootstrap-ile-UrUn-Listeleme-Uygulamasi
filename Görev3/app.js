fetch("https://dummyjson.com/products")
.then(response=>response.json())
.then(data=>{

    products(data.products);

});

function products(list){

    let html="";

    list.forEach(product=>{

        html+=`

        <div class="col-6 col-sm-6 col-md-4 col-lg-3 mb-4">


            <div class="card h-100 shadow">

                <img
                src="${product.thumbnail}"
                class="card-img-top">

                <div class="card-body">

                    <h5 class="card-title" >
                        ${product.title}</h5>

                    <p>${product.category}</p>

                    <div class="price">

                        $${product.price}

                    </div>

                    <p>

                    ⭐ ${product.rating}

                    </p>

                    <p>

                    Stok : ${product.stock}

                    </p>

                    <button
                    class="btn btn-primary w-100"
                    onclick="detail(${product.id})">

                    Detay

                    </button>

                </div>

            </div>

        </div>

        `;

    });

    document.getElementById("products").innerHTML=html;

}

function detail(id){

fetch(`https://dummyjson.com/products/${id}`)

.then(response=>response.json())

.then(product=>{

document.getElementById("modalTitle").innerHTML=product.title;

const rounded = Math.round(product.rating);
const stars = "★".repeat(rounded) + "☆".repeat(5 - rounded);

const stockPct = Math.min(100, Math.round((product.stock / 50) * 100));
const lowClass = product.stock <= 10 ? "low" : "";

document.getElementById("modalBody").innerHTML=`

<div class="row g-4">
  <div class="col-12 col-md-5">
    <div class="detail-img-wrap">
      <img src="${product.thumbnail}" class="img-fluid rounded">
    </div>
  </div>
  <div class="col-12 col-md-7">
    <span class="category-chip">${product.category.toUpperCase()}</span>
    <p class="text-secondary mt-2">${product.description}</p>

    <div class="d-flex align-items-center gap-3 mb-2">
      <span class="detail-price">$${product.price}</span>
      <span class="rating-stars">${stars} (${product.rating})</span>
    </div>

    <div class="stock-meter">
      <div class="stock-meter-fill ${lowClass}" style="width:${stockPct}%"></div>
    </div>
    <div class="stock-label">${product.stock} adet stokta</div>

    <hr>

    <ul class="list-unstyled small text-muted mb-0">
      <li><strong>Marka:</strong> ${product.brand ?? "—"}</li>
      <li><strong>Stok:</strong> ${product.stock}</li>
      <li><strong>SKU:</strong> ${product.sku ?? "—"}</li>
      <li><strong>Durum:</strong> ${product.availabilityStatus ?? "—"}</li>
      <li><strong>Kargo:</strong> ${product.shippingInformation ?? "—"}</li>
      <li><strong>Garanti:</strong> ${product.warrantyInformation ?? "—"}</li>
      <li><strong>İade:</strong> ${product.returnPolicy ?? "—"}</li>
    </ul>
  </div>
</div>

`;

let modal=new bootstrap.Modal(document.getElementById("detailModal"));

modal.show();

});

}