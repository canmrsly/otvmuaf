import React, { useState, useMemo } from 'react';
import { vehicles } from './data/vehicles';
import {
    Search,
    X,
    ArrowRight,
    ArrowLeftRight,
    Check,
    Gauge,
    Zap,
    Package,
    Droplet,
    Settings,
    Fuel,
    Info,
    Filter
} from 'lucide-react';

function App() {
    const [selectedBrand, setSelectedBrand] = useState('Hepsi');
    const [selectedFuel, setSelectedFuel] = useState('Hepsi');
    const [selectedTrans, setSelectedTrans] = useState('Hepsi');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [compareList, setCompareList] = useState([]);
    const [showCompareModal, setShowCompareModal] = useState(false);
    const [sortBy, setSortBy] = useState('default');

    const brands = useMemo(() => ['Hepsi', ...new Set(vehicles.map(v => v.brand))], []);

    const allModels = useMemo(() => {
        return vehicles.flatMap(brand =>
            brand.models.map(model => ({ ...model, brand: brand.brand }))
        );
    }, []);

    const availableFuels = useMemo(() => {
        const models = selectedBrand === 'Hepsi' ? allModels : allModels.filter(m => m.brand === selectedBrand);
        return ['Hepsi', ...new Set(models.map(m => m.fuel))];
    }, [selectedBrand, allModels]);

    const availableTrans = useMemo(() => {
        const models = selectedBrand === 'Hepsi' ? allModels : allModels.filter(m => m.brand === selectedBrand);
        return ['Hepsi', ...new Set(models.map(m => m.transmission.split(' ')[0]))];
    }, [selectedBrand, allModels]);

    const filteredModels = useMemo(() => {
        let result = allModels.filter(m => {
            const matchesBrand = selectedBrand === 'Hepsi' || m.brand === selectedBrand;
            const matchesFuel = selectedFuel === 'Hepsi' || m.fuel === selectedFuel;
            const matchesTrans = selectedTrans === 'Hepsi' || m.transmission.includes(selectedTrans);
            const matchesSearch =
                m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                m.brand.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesBrand && matchesFuel && matchesTrans && matchesSearch;
        });

        if (sortBy === 'price-asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
            result.sort((a, b) => b.price - a.price);
        }

        return result;
    }, [selectedBrand, selectedFuel, selectedTrans, searchTerm, sortBy, allModels]);

    const toggleCompare = (vehicle) => {
        const isAlreadyAdded = compareList.find(v => v.name === vehicle.name);
        if (isAlreadyAdded) {
            setCompareList(compareList.filter(v => v.name !== vehicle.name));
        } else {
            if (compareList.length < 3) {
                setCompareList([...compareList, vehicle]);
            } else {
                alert("En fazla 3 aracı karşılaştırabilirsiniz.");
            }
        }
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('tr-TR', {
            style: 'currency',
            currency: 'TRY',
            maximumFractionDigits: 0
        }).format(price);
    };

    return (
        <div className="app-root">
            <header>
                <div className="main-container">
                    <div className="status-badge">
                        <Info size={14} /> GÜNCEL ARALIK 2025 LİSTESİ
                    </div>
                    <h1>ÖTV Muafiyetli Araç Portalı</h1>
                    <p className="description-text">
                        Markaların resmi Aralık ayı liste fiyatları ile ÖTV muafiyetli seçenekleri keşfedin.
                        Güvenilir veri, anlık karşılaştırma.
                    </p>
                </div>
            </header>

            <main className="main-container">
                <div className="page-layout">
                    {/* Filtreleme Yan Paneli */}
                    <aside className="sidebar">
                        <div className="sidebar-header">
                            <Filter size={20} />
                            <h3>Filtreler</h3>
                        </div>

                        <div className="filter-sections">
                            <div className="filter-group">
                                <label className="filter-label">
                                    <Settings size={14} style={{ transform: 'rotate(90deg)' }} /> Sıralama
                                </label>
                                <select
                                    className="filter-select"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="default">Önerilen</option>
                                    <option value="price-asc">Fiyat: Düşükten Yükseğe</option>
                                    <option value="price-desc">Fiyat: Yüksekten Düşüğe</option>
                                </select>
                            </div>

                            <div className="filter-group">
                                <label className="filter-label">
                                    <Info size={14} /> Marka
                                </label>
                                <div className="brand-chips vertical-chips">
                                    {brands.map(brand => (
                                        <button
                                            key={brand}
                                            className={`chip ${selectedBrand === brand ? 'active' : ''}`}
                                            onClick={() => {
                                                setSelectedBrand(brand);
                                                setSelectedFuel('Hepsi');
                                                setSelectedTrans('Hepsi');
                                            }}
                                        >
                                            {brand}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="filter-group">
                                <label className="filter-label">
                                    <Fuel size={14} /> Yakıt Tipi
                                </label>
                                <div className="brand-chips vertical-chips">
                                    {availableFuels.map(fuel => (
                                        <button
                                            key={fuel}
                                            className={`chip ${selectedFuel === fuel ? 'active' : ''}`}
                                            onClick={() => setSelectedFuel(fuel)}
                                        >
                                            {fuel}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="filter-group">
                                <label className="filter-label">
                                    <Settings size={14} /> Şanzıman
                                </label>
                                <div className="brand-chips vertical-chips">
                                    {availableTrans.map(trans => (
                                        <button
                                            key={trans}
                                            className={`chip ${selectedTrans === trans ? 'active' : ''}`}
                                            onClick={() => setSelectedTrans(trans)}
                                        >
                                            {trans}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Ana İçerik Alanı */}
                    <div className="main-content">
                        <div className="search-wrapper">
                            <div className="input-field-group">
                                <Search className="search-icon-pos" size={18} />
                                <input
                                    type="text"
                                    placeholder="Araç veya marka ismi ile arama yapın..."
                                    className="filter-input"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <section className="data-grid">
                            {filteredModels.length > 0 ? (
                                filteredModels.map((vehicle, idx) => (
                                    <div key={idx} className="vehicle-card">
                                        <div className="brand-label">{vehicle.brand}</div>
                                        <h3 className="model-title">{vehicle.name}</h3>

                                        <div className="price-summary">
                                            <div className="price-label-text">Muafiyetli Liste Fiyatı</div>
                                            <div className="price-actual">{formatPrice(vehicle.price)}</div>
                                        </div>

                                        <div className="feature-list">
                                            <div className="feature-item">
                                                <Check size={16} className="feature-dot" />
                                                <span>{vehicle.transmission}</span>
                                            </div>
                                            <div className="feature-item">
                                                <Check size={16} className="feature-dot" />
                                                <span>{vehicle.fuel}</span>
                                            </div>
                                        </div>

                                        <div className="action-buttons">
                                            <button
                                                className="btn-base btn-solid"
                                                onClick={() => setSelectedVehicle(vehicle)}
                                            >
                                                İncele <ArrowRight size={18} style={{ marginLeft: '0.5rem' }} />
                                            </button>
                                            <button
                                                className={`btn-base btn-outline ${compareList.find(v => v.name === vehicle.name) ? 'active' : ''}`}
                                                onClick={() => toggleCompare(vehicle)}
                                                title="Karşılaştır"
                                            >
                                                <ArrowLeftRight size={20} />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem', background: 'white', borderRadius: '1rem', border: '1px solid var(--border-subtle)' }}>
                                    <Filter size={48} style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }} />
                                    <h3 style={{ fontWeight: 700 }}>Sonuç Bulunamadı</h3>
                                    <p style={{ color: 'var(--text-soft)' }}>Seçtiğiniz kriterlere uygun araç bulunmamaktadır.</p>
                                    <button
                                        className="chip"
                                        style={{ marginTop: '1.5rem', background: 'var(--primary)', color: 'white' }}
                                        onClick={() => {
                                            setSelectedBrand('Hepsi');
                                            setSelectedFuel('Hepsi');
                                            setSelectedTrans('Hepsi');
                                            setSearchTerm('');
                                        }}
                                    >
                                        Tüm Filtreleri Temizle
                                    </button>
                                </div>
                            )}
                        </section>
                    </div>
                </div>

                {/* Comparison Dock */}
                {compareList.length > 0 && (
                    <div className="comparison-dock">
                        <div className="dock-info">
                            <div className="dock-count">{compareList.length}</div>
                            <span style={{ fontWeight: 600 }}>Araç Seçildi</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                className="chip"
                                style={{ border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white' }}
                                onClick={() => setCompareList([])}
                            >
                                Sıfırla
                            </button>
                            <button className="dock-btn" onClick={() => setShowCompareModal(true)}>
                                Karşılaştır
                            </button>
                        </div>
                    </div>
                )}

                {/* Details Panel */}
                {selectedVehicle && (
                    <div className="overlay" onClick={() => setSelectedVehicle(null)}>
                        <div className="panel-content" onClick={e => e.stopPropagation()}>
                            <button className="close-panel-btn" onClick={() => setSelectedVehicle(null)}>
                                <X size={24} />
                            </button>

                            <div className="panel-header">
                                <div className="brand-label">{selectedVehicle.brand}</div>
                                <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>{selectedVehicle.name}</h2>
                                <div className="price-summary" style={{ display: 'inline-block', minWidth: '300px' }}>
                                    <div className="price-label-text">Muafiyetli Özel Fiyat</div>
                                    <div className="price-actual" style={{ fontSize: '2.5rem' }}>{formatPrice(selectedVehicle.price)}</div>
                                </div>
                            </div>

                            <div className="specs-grid-layout">
                                <div className="spec-block">
                                    <Gauge size={20} style={{ color: 'var(--primary-accent)', marginBottom: '0.5rem' }} />
                                    <div className="spec-category">Motor Gücü</div>
                                    <div className="spec-detail">{selectedVehicle.engine || '-'}</div>
                                </div>
                                <div className="spec-block">
                                    <Zap size={20} style={{ color: 'var(--primary-accent)', marginBottom: '0.5rem' }} />
                                    <div className="spec-category">Azami Tork</div>
                                    <div className="spec-detail">{selectedVehicle.torque || '-'}</div>
                                </div>
                                <div className="spec-block">
                                    <Package size={20} style={{ color: 'var(--primary-accent)', marginBottom: '0.5rem' }} />
                                    <div className="spec-category">Bagaj</div>
                                    <div className="spec-detail">{selectedVehicle.trunk || '-'}</div>
                                </div>
                                <div className="spec-block">
                                    <Droplet size={20} style={{ color: 'var(--primary-accent)', marginBottom: '0.5rem' }} />
                                    <div className="spec-category">Tüketim</div>
                                    <div className="spec-detail">{selectedVehicle.consumption || '-'}</div>
                                </div>
                                <div className="spec-block">
                                    <Settings size={20} style={{ color: 'var(--primary-accent)', marginBottom: '0.5rem' }} />
                                    <div className="spec-category">Şanzıman</div>
                                    <div className="spec-detail">{selectedVehicle.transmission || '-'}</div>
                                </div>
                                <div className="spec-block">
                                    <Fuel size={20} style={{ color: 'var(--primary-accent)', marginBottom: '0.5rem' }} />
                                    <div className="spec-category">Yakıt Tipi</div>
                                    <div className="spec-detail">{selectedVehicle.fuel || '-'}</div>
                                </div>
                            </div>

                            <div style={{ padding: '2.5rem', background: '#f8fafc', borderTop: '1px solid var(--border-subtle)' }}>
                                <h4 style={{ marginBottom: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <Package size={20} className="text-primary-accent" /> Donanım Özellikleri
                                </h4>
                                {selectedVehicle.features ? (
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                                        {selectedVehicle.features.map((feature, fIdx) => (
                                            <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-soft)' }}>
                                                <div style={{ marginTop: '4px', color: '#10b981' }}>
                                                    <Check size={16} />
                                                </div>
                                                <span style={{ lineHeight: '1.4' }}>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                                        <p style={{ color: 'var(--text-soft)', fontSize: '1rem' }}>
                                            {selectedVehicle.brand} {selectedVehicle.name} için donanım verileri yakında eklenecektir.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Comparison Modal */}
                {showCompareModal && (
                    <div className="overlay" onClick={() => setShowCompareModal(false)}>
                        <div className="panel-content" style={{ maxWidth: '1100px' }} onClick={e => e.stopPropagation()}>
                            <button className="close-panel-btn" onClick={() => setShowCompareModal(false)}>
                                <X size={24} />
                            </button>

                            <div className="panel-header">
                                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Araç Karşılaştırma Analizi</h2>
                            </div>

                            <div style={{ padding: '2rem', overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr>
                                            <th style={{ padding: '1.5rem', textAlign: 'left', borderBottom: '2px solid var(--border-subtle)', color: 'var(--text-muted)' }}>Özellikler</th>
                                            {compareList.map((v, i) => (
                                                <th key={i} style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '2px solid var(--border-subtle)' }}>
                                                    <div className="brand-label">{v.brand}</div>
                                                    <div style={{ fontWeight: 700 }}>{v.name}</div>
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { l: 'Birim Fiyat', k: 'price', f: formatPrice },
                                            { l: 'Motor Gücü', k: 'engine' },
                                            { l: 'Tork Değeri', k: 'torque' },
                                            { l: 'Bagaj Hacmi', k: 'trunk' },
                                            { l: 'Yakıt Tüketimi', k: 'consumption' },
                                            { l: 'Şanzıman', k: 'transmission' },
                                            { l: 'Yakıt Tipi', k: 'fuel' }
                                        ].map((row, rIdx) => (
                                            <tr key={rIdx}>
                                                <td style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-subtle)', fontWeight: 600, color: 'var(--text-soft)' }}>{row.l}</td>
                                                {compareList.map((v, vIdx) => (
                                                    <td key={vIdx} style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-subtle)', textAlign: 'center' }}>
                                                        {row.f ? row.f(v[row.k]) : (v[row.k] || '-')}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <footer style={{ marginTop: '8rem', padding: '4rem 0', background: 'white', borderTop: '1px solid var(--border-subtle)', textAlign: 'center' }}>
                <div className="main-container">
                    <h3 style={{ fontWeight: 800, marginBottom: '1rem' }}>ÖTV Muafiyetli Araç Portalı</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                        © 2025 Tüm Hakları Saklıdır. Veriler resmi marka bültenlerinden derlenmiştir.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default App;
