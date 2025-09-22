export default function Pricing() {
  return (
    <section id="pricing"> {/* Removed px-6 py-20 */}
      <h2 className="section-title">Competitive Pricing</h2> {/* Use section-title class */}
      <div className="tableWrap"> {/* Use tableWrap class */}
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Specification</th>
              <th>Packing</th>
              <th>Port</th>
              <th>Price (USD/MT)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Traditional Basmati</td>
              <td>8.10mm max</td>
              <td>50 KG PP</td>
              <td>Mundra</td>
              <td><strong>$1,450</strong></td>
            </tr>
            <tr>
              <td>Pusa White Sella</td>
              <td>Premium Grade</td>
              <td>50 KG PP</td>
              <td>Nhava Sheva</td>
              <td><strong>$1,380</strong></td>
            </tr>
            <tr>
              <td>Steam Basmati</td>
              <td>8.00mm max</td>
              <td>50 KG PP</td>
              <td>Mundra</td>
              <td><strong>$1,420</strong></td>
            </tr>
            <tr>
              <td>Organic Brown</td>
              <td>Certified</td>
              <td>25 KG Jute</td>
              <td>Any Port</td>
              <td><strong>$1,580</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
